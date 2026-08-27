use ocr_rs::{OcrEngine};

use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone, PartialEq)]
#[ts(export)]
#[serde(tag = "type")]
pub struct OcrResult {
    pub text: String,
    pub confidence: f32,
    pub bbox: BoundingBox,
}

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone, PartialEq)]
#[ts(export)]
#[serde(tag = "type")]
pub struct BoundingBox {
    pub width: u32,
    pub height: u32,
    pub x: u32,
    pub y: u32,

    //optional if text is rotated represents 4 corners (x,y)
    pub points: Option<[[f32; 2]; 4]>,
}

pub fn ocr_image(
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<Vec<OcrResult>, Box<dyn std::error::Error>> {
    let engine = OcrEngine::new(
        // TODO change to init once
        "models/PP-OCRv6_small_det.mnn",
        "models/PP-OCRv6_small_rec.mnn",
        "models/ppocr_keys_v6_small.txt",
        None,
    )?;

    let mut image = image::open(image_path)?;
    image = image.crop_imm(x, y, width, height);

    let res = engine.recognize(&image)?;


    let mut results = Vec::new();
    for item in res {
        let points = item
            .bbox
            .points
            .map(|pts| std::array::from_fn(|i| [pts[i].x + x as f32, pts[i].y + y as f32]));

        let result = OcrResult {
            text: item.text,
            confidence: item.confidence,
            bbox: BoundingBox {
                x: item.bbox.rect.left() as u32 + x,
                y: item.bbox.rect.top() as u32 + y,
                width: item.bbox.rect.width(),
                height: item.bbox.rect.height(),
                points,
            },
        };

        results.push(result);
    }

    Ok(results)
}

