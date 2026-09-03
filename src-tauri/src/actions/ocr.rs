use ocr_rs::OcrEngine;

use serde::{Deserialize, Serialize};
use tauri::Manager;

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone, PartialEq)]
#[ts(export)]
#[serde(tag = "type")]
pub struct OcrResult {
    pub text: String,
    pub confidence: f32,
    /// whole textbox bounding box
    pub bbox: BoundingBox,
    pub characters: Vec<Character>,
}

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone, PartialEq)]
#[ts(export)]
#[serde(tag = "type")]
pub struct Character {
    /// Recognized Unicode scalar value.
    pub character: char,
    /// Confidence score emitted for this character.
    pub confidence: f32,
    /// Character quadrilateral in recognition order: start-top, end-top,
    /// end-bottom, start-bottom.
    pub points: Option<[[f32; 2]; 4]>,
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
    app: tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<Vec<OcrResult>, Box<dyn std::error::Error>> {
    let resource_dir = app.path().resource_dir()?;
    
    let det_model = resource_dir.join("models/PP-OCRv6_small_det.mnn");
    let rec_model = resource_dir.join("models/PP-OCRv6_small_rec.mnn");
    let keys = resource_dir.join("models/ppocr_keys_v6_small.txt");

    let engine = OcrEngine::new(
        det_model.to_str().ok_or("Invalid detector model path")?,
        rec_model.to_str().ok_or("Invalid recognizer model path")?,
        keys.to_str().ok_or("Invalid keys path")?,
        None,
    )?;

    let mut image = image::open(image_path)?;
    image = image.crop_imm(x, y, width, height);

    let res = engine.recognize_with_alignment(&image)?;

    let mut results = Vec::new();
    for item in res {
        println!("{:?}", item.text);
        let points = item
            .bbox
            .points
            .map(|pts| std::array::from_fn(|i| [pts[i].x + x as f32, pts[i].y + y as f32]));

        let mut characters: Vec<Character> = Vec::with_capacity(item.characters.len());

        if let Some(first) = item.characters.first() {
            // lib error first char has 5px left padding
            characters.push(Character {
                character: first.character,
                confidence: first.confidence,
                points: Some(first.points.map(|p| [p.x + x as f32 + 5.0, p.y + y as f32])),
            });
        }

        for i in 1..item.characters.len() {
            let ch = &item.characters[i];
            characters.push(Character {
                character: ch.character,
                confidence: ch.confidence,
                points: Some(ch.points.map(|p| [p.x + x as f32, p.y + y as f32])),
            });
        }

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
            characters,
        };

        results.push(result);
    }

    Ok(results)
}
