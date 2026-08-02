#import <Foundation/Foundation.h>
#import <ScreenCaptureKit/ScreenCaptureKit.h>
#import <CoreGraphics/CoreGraphics.h>
#import <CoreMedia/CoreMedia.h>
#import <CoreVideo/CoreVideo.h>
#import <AppKit/AppKit.h>

// Simple semaphore-based sync wrapper around the async SCK API
@interface ScreenCapturer : NSObject <SCStreamOutput>
@property (nonatomic, strong) dispatch_semaphore_t semaphore;
@property (nonatomic, assign) CVPixelBufferRef pixelBuffer;
@property (nonatomic, assign) BOOL didCapture;
@end

@implementation ScreenCapturer

- (instancetype)init {
    self = [super init];
    _semaphore = dispatch_semaphore_create(0);
    _pixelBuffer = NULL;
    _didCapture = NO;
    return self;
}

// SCStreamOutput delegate — called when a frame arrives
- (void)stream:(SCStream *)stream
    didOutputSampleBuffer:(CMSampleBufferRef)sampleBuffer
                  ofType:(SCStreamOutputType)type {

    if (self.didCapture) return; // only want first frame

    CVPixelBufferRef pb = CMSampleBufferGetImageBuffer(sampleBuffer);
    if (!pb) return;

    CVPixelBufferRetain(pb);
    self.pixelBuffer = pb;
    self.didCapture = YES;
    dispatch_semaphore_signal(self.semaphore);
}

@end


// The function Rust calls — returns 0 on success, -1 on failure
// out_path must point to a writable location, e.g. /tmp/capture.png
int capture_screen_macos(const char *out_path) {
    __block int result = -1;
    dispatch_semaphore_t done = dispatch_semaphore_create(0);

    // SCShareableContent.getWithCompletionHandler must run on main or a bg queue
    [SCShareableContent getShareableContentWithCompletionHandler:^(
        SCShareableContent *content, NSError *error) {

        if (error || !content) {
            dispatch_semaphore_signal(done);
            return;
        }

        // Grab primary display (first in the list matches CGMainDisplayID)
        SCDisplay *primaryDisplay = nil;
        for (SCDisplay *d in content.displays) {
            if (d.displayID == CGMainDisplayID()) {
                primaryDisplay = d;
                break;
            }
        }

        if (!primaryDisplay) {
            dispatch_semaphore_signal(done);
            return;
        }

        // Include all windows on that display
        SCContentFilter *filter = [[SCContentFilter alloc]
            initWithDisplay:primaryDisplay
            excludingWindows:@[]];

        SCStreamConfiguration *config = [[SCStreamConfiguration alloc] init];
        config.width = primaryDisplay.width;
        config.height = primaryDisplay.height;
        config.pixelFormat = kCVPixelFormatType_32BGRA;
        config.capturesAudio = NO;
        config.showsCursor = NO; // no cursor in screenshot
        // Match display's actual scale factor (Retina)
        NSScreen *mainScreen = [NSScreen mainScreen];
        CGFloat scale = mainScreen ? mainScreen.backingScaleFactor : 1.0;
        config.width  = (size_t)(primaryDisplay.width  * scale);
        config.height = (size_t)(primaryDisplay.height * scale);

        ScreenCapturer *capturer = [[ScreenCapturer alloc] init];
        SCStream *stream = [[SCStream alloc]
            initWithFilter:filter
             configuration:config
                  delegate:nil];

        NSError *addErr = nil;
        [stream addStreamOutput:capturer
                           type:SCStreamOutputTypeScreen
             sampleHandlerQueue:dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0)
                          error:&addErr];

        if (addErr) {
            dispatch_semaphore_signal(done);
            return;
        }

        [stream startCaptureWithCompletionHandler:^(NSError *startErr) {
            if (startErr) {
                dispatch_semaphore_signal(done);
                return;
            }

            // Wait for first frame (2 second timeout)
            dispatch_semaphore_wait(capturer.semaphore,
                dispatch_time(DISPATCH_TIME_NOW, 2 * NSEC_PER_SEC));

            [stream stopCaptureWithCompletionHandler:^(NSError *stopErr) {}];

            CVPixelBufferRef pb = capturer.pixelBuffer;
            if (!pb) {
                dispatch_semaphore_signal(done);
                return;
            }

            // Convert CVPixelBuffer → NSBitmapImageRep → PNG
            CVPixelBufferLockBaseAddress(pb, kCVPixelBufferLock_ReadOnly);

            size_t width   = CVPixelBufferGetWidth(pb);
            size_t height  = CVPixelBufferGetHeight(pb);
            size_t stride  = CVPixelBufferGetBytesPerRow(pb);
            void  *base    = CVPixelBufferGetBaseAddress(pb);

            // BGRA → RGBA swap
            NSInteger bytesPerPixel = 4;
            unsigned char *rgba = malloc(width * height * bytesPerPixel);
            for (size_t row = 0; row < height; row++) {
                unsigned char *src = (unsigned char *)base + row * stride;
                unsigned char *dst = rgba + row * width * 4;
                for (size_t col = 0; col < width; col++) {
                    dst[col*4+0] = src[col*4+2]; // R
                    dst[col*4+1] = src[col*4+1]; // G
                    dst[col*4+2] = src[col*4+0]; // B
                    dst[col*4+3] = src[col*4+3]; // A
                }
            }

            CVPixelBufferUnlockBaseAddress(pb, kCVPixelBufferLock_ReadOnly);
            CVPixelBufferRelease(pb);

            NSBitmapImageRep *rep = [[NSBitmapImageRep alloc]
                initWithBitmapDataPlanes:&rgba
                              pixelsWide:width
                              pixelsHigh:height
                           bitsPerSample:8
                         samplesPerPixel:4
                                hasAlpha:YES
                                isPlanar:NO
                          colorSpaceName:NSDeviceRGBColorSpace
                             bytesPerRow:width * 4
                            bitsPerPixel:32];

            NSData *png = [rep representationUsingType:NSBitmapImageFileTypePNG
                                            properties:@{}];
            free(rgba);

            NSString *path = [NSString stringWithUTF8String:out_path];
            result = [png writeToFile:path atomically:YES] ? 0 : -1;

            dispatch_semaphore_signal(done);
        }];
    }];

    dispatch_semaphore_wait(done, dispatch_time(DISPATCH_TIME_NOW, 5 * NSEC_PER_SEC));
    return result;
}