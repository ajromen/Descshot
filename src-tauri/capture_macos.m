#import <Foundation/Foundation.h>
#import <ScreenCaptureKit/ScreenCaptureKit.h>
#import <CoreGraphics/CoreGraphics.h>
#import <CoreMedia/CoreMedia.h>
#import <CoreVideo/CoreVideo.h>
#import <AppKit/AppKit.h>

@interface ScreenCapturer : NSObject <SCStreamOutput>

@property (nonatomic, strong) dispatch_semaphore_t semaphore;
@property (nonatomic, assign) CVPixelBufferRef pixelBuffer;
@property (nonatomic, assign) BOOL didCapture;

@end

@implementation ScreenCapturer

- (instancetype)init {
    self = [super init];

    if (self) {
        _semaphore = dispatch_semaphore_create(0);
        _pixelBuffer = NULL;
        _didCapture = NO;
    }

    return self;
}

- (void)stream:(SCStream *)stream
    didOutputSampleBuffer:(CMSampleBufferRef)sampleBuffer
                  ofType:(SCStreamOutputType)type {

    if (self.didCapture)
        return;

    CVPixelBufferRef pb = CMSampleBufferGetImageBuffer(sampleBuffer);

    if (!pb)
        return;

    CVPixelBufferRetain(pb);

    self.pixelBuffer = pb;
    self.didCapture = YES;

    dispatch_semaphore_signal(self.semaphore);
}

@end


int capture_screen_macos(
    unsigned char **out_pixels,
    uint32_t *out_width,
    uint32_t *out_height
) {
    __block int result = -1;

    dispatch_semaphore_t done =
        dispatch_semaphore_create(0);

    [SCShareableContent getShareableContentWithCompletionHandler:^(
        SCShareableContent *content,
        NSError *error
    ) {

        if (error || !content) {
            dispatch_semaphore_signal(done);
            return;
        }

        SCDisplay *primaryDisplay = nil;

        for (SCDisplay *display in content.displays) {
            if (display.displayID == CGMainDisplayID()) {
                primaryDisplay = display;
                break;
            }
        }

        if (!primaryDisplay) {
            dispatch_semaphore_signal(done);
            return;
        }

        SCContentFilter *filter =
            [[SCContentFilter alloc]
                initWithDisplay:primaryDisplay
                excludingWindows:@[]];

        SCStreamConfiguration *config =
            [[SCStreamConfiguration alloc] init];

        NSScreen *screen = [NSScreen mainScreen];

        CGFloat scale =
            screen ? screen.backingScaleFactor : 1.0;

        config.width =
            (size_t)(primaryDisplay.width * scale);

        config.height =
            (size_t)(primaryDisplay.height * scale);

        config.pixelFormat =
            kCVPixelFormatType_32BGRA;

        config.capturesAudio = NO;
        config.showsCursor = NO;

        ScreenCapturer *capturer =
            [[ScreenCapturer alloc] init];

        SCStream *stream =
            [[SCStream alloc]
                initWithFilter:filter
                configuration:config
                delegate:nil];

        NSError *addError = nil;

        [stream addStreamOutput:capturer
                           type:SCStreamOutputTypeScreen
             sampleHandlerQueue:
                 dispatch_get_global_queue(
                     QOS_CLASS_USER_INITIATED,
                     0)
                          error:&addError];

        if (addError) {
            dispatch_semaphore_signal(done);
            return;
        }

        [stream startCaptureWithCompletionHandler:^(NSError *startError) {

            if (startError) {
                dispatch_semaphore_signal(done);
                return;
            }

            dispatch_semaphore_wait(
                capturer.semaphore,
                dispatch_time(
                    DISPATCH_TIME_NOW,
                    2 * NSEC_PER_SEC
                )
            );

            [stream stopCaptureWithCompletionHandler:^(NSError *stopError) {

                CVPixelBufferRef pb =
                    capturer.pixelBuffer;

                if (!pb) {
                    dispatch_semaphore_signal(done);
                    return;
                }

                CVPixelBufferLockBaseAddress(
                    pb,
                    kCVPixelBufferLock_ReadOnly
                );

                size_t width =
                    CVPixelBufferGetWidth(pb);

                size_t height =
                    CVPixelBufferGetHeight(pb);

                size_t stride =
                    CVPixelBufferGetBytesPerRow(pb);

                uint8_t *base =
                    (uint8_t *)CVPixelBufferGetBaseAddress(pb);

                size_t size =
                    width * height * 4;

                uint8_t *rgba =
                    malloc(size);

                if (!rgba) {
                    CVPixelBufferUnlockBaseAddress(
                        pb,
                        kCVPixelBufferLock_ReadOnly
                    );

                    CVPixelBufferRelease(pb);

                    dispatch_semaphore_signal(done);
                    return;
                }

                for (size_t row = 0; row < height; row++) {

                    uint8_t *src =
                        base + row * stride;

                    uint8_t *dst =
                        rgba + row * width * 4;

                    for (size_t col = 0; col < width; col++) {

                        dst[col * 4 + 0] =
                            src[col * 4 + 2];

                        dst[col * 4 + 1] =
                            src[col * 4 + 1];

                        dst[col * 4 + 2] =
                            src[col * 4 + 0];

                        dst[col * 4 + 3] =
                            src[col * 4 + 3];
                    }
                }

                CVPixelBufferUnlockBaseAddress(
                    pb,
                    kCVPixelBufferLock_ReadOnly
                );

                CVPixelBufferRelease(pb);

                *out_pixels = rgba;
                *out_width = (uint32_t)width;
                *out_height = (uint32_t)height;

                result = 0;

                dispatch_semaphore_signal(done);
            }];
        }];
    }];

    dispatch_semaphore_wait(
        done,
        dispatch_time(
            DISPATCH_TIME_NOW,
            5 * NSEC_PER_SEC
        )
    );

    return result;
}


void free_capture_buffer(unsigned char *ptr) {
    if (ptr) {
        free(ptr);
    }
}