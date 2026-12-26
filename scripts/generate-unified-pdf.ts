import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import {
  BRAKING_CORE_QAS,
  UNIFIED_CHAPTERS,
  UNIFIED_PDF_FILENAME,
  UNIFIED_TOTAL_STATS,
  getHandbookScenarioSource,
  getMasteryVisualById,
} from '../src/data/unifiedCurriculum';
import {
  CLUTCH_BRAKE_12_MATRIX,
  GEAR_SHIFT_PAIR_GUIDES,
  LAUNCH_6_SYMPTOMS,
  QUICK_ACTION_TABLE,
  STEERING_8_SCENARIOS,
  VIOS_9_ALIGNMENT_METHODS,
  VIOS_CALIBRATION_9_STEPS,
} from '../src/data/editorialDeepGuides';
import type { UnifiedChapterBundle, UnifiedItem } from '../src/types/unifiedCurriculum';
import { drawSupplemental3DPdf } from './pdfSupplemental3D';
import { drawMasteryKVisualPdf } from './pdfMasteryKVisual';
import { drawHandbook3DFramePdf } from './pdfHandbook3D';

const FONT_REGULAR = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';
const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf';
const FONT_ITALIC = '/usr/share/fonts/truetype/noto/NotoSans-Italic.ttf';

const OUTPUT_PATH = path.resolve('public', UNIFIED_PDF_FILENAME);

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MX = 36;
const CW = PAGE_W - MX * 2;
const TOP_Y = 42;
const MAX_Y = PAGE_H - 42;
const FOOTER_Y = PAGE_H - 28;

const C = {
  navy: '#0F2942',
  guide: '#0369A1',
  guideBg: '#F0F9FF',
  guideBorder: '#BAE6FD',
  safety: '#C2410C',
  safetyBg: '#FFF7ED',
  safetyBorder: '#FDBA74',
  pass: '#047857',
  passBg: '#ECFDF5',
  passBorder: '#A7F3D0',
  danger: '#B91C1C',
  dangerBg: '#FEF2F2',
  dangerBorder: '#FECACA',
  text: '#0F172A',
  muted: '#334155',
  subtle: '#64748B',
  border: '#CBD5E1',
  bg: '#F8FAFC',
};

type PDFDoc = PDFKit.PDFDocument;

function safePdf(text: string | undefined): string {
  if (!text) return '';
  return text
    .replace(/→/g, '=>')
    .replace(/↔/g, '<=>')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≠/g, '!=')
    .replace(/≈/g, '~')
    .replace(/×/g, 'x')
    .replace(/–/g, '-')
    .replace(/—/g, '-');
}

function drawChrome(doc: PDFDoc, headerText: string, pageNum: number, totalPages: number) {
  doc.save();
  doc.font('R').fontSize(7.8).fillColor(C.subtle).text(safePdf(headerText), MX, 17, {
    width: CW - 40,
    lineBreak: false,
  });
  doc.moveTo(MX, 30).lineTo(PAGE_W - MX, 30).strokeColor(C.border).lineWidth(0.5).stroke();

  doc.moveTo(MX, FOOTER_Y - 6).lineTo(PAGE_W - MX, FOOTER_Y - 6).strokeColor(C.border).lineWidth(0.5).stroke();
  doc.font('R').fontSize(7.8).fillColor(C.subtle).text(
    safePdf('Giáo trình Học Lái Xe Ô Tô Số Sàn · Toyota Vios 2014–2018 · 9 chương thống nhất'),
    MX,
    FOOTER_Y,
    { width: CW - 80, lineBreak: false },
  );
  doc.font('B').fontSize(7.8).fillColor(C.navy).text(
    `Trang ${pageNum}/${totalPages}`,
    PAGE_W - MX - 76,
    FOOTER_Y,
    { width: 76, align: 'right', lineBreak: false },
  );
  doc.restore();
}

function drawBox(
  doc: PDFDoc,
  x: number,
  y: number,
  w: number,
  title: string,
  body: string,
  bg: string,
  border: string,
  titleColor: string,
  bodySize = 8.4,
): number {
  const padX = 10;
  const padY = 7;
  const safeTitle = safePdf(title);
  const safeBody = safePdf(body);
  doc.font('B').fontSize(8.2);
  const th = doc.heightOfString(safeTitle, { width: w - padX * 2 });
  doc.font('R').fontSize(bodySize);
  const bh = doc.heightOfString(safeBody, { width: w - padX * 2, lineGap: 1.5 });
  const totalH = padY * 2 + th + 3 + bh;

  doc.save();
  doc.roundedRect(x, y, w, totalH, 5).fillAndStroke(bg, border);
  doc.font('B').fontSize(8.2).fillColor(titleColor).text(safeTitle, x + padX, y + padY, {
    width: w - padX * 2,
  });
  doc.font('R').fontSize(bodySize).fillColor(C.text).text(safeBody, x + padX, y + padY + th + 3, {
    width: w - padX * 2,
    lineGap: 1.5,
  });
  doc.restore();
  return y + totalH;
}

const ROLE_VI = {
  guide: 'Huong dan',
  exercise: 'Bai tap',
  situation: 'Tinh huong',
} as const;

async function main() {
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 0, bottom: 0, left: 0, right: 0 },
    autoFirstPage: false,
    bufferPages: true,
    info: {
      Title: 'Giáo trình Học Lái Xe Ô Tô Số Sàn — 9 Chương Biên Tập Chuyên Sâu',
      Author: 'Cẩm nang Lái Xe Số Sàn Việt Nam',
      Subject: `${UNIFIED_TOTAL_STATS.totalItems} bài sâu không trùng lặp · ${UNIFIED_TOTAL_STATS.supplemental3D} hình 3D & đồ thị RPM · Toyota Vios 2014–2018`,
    },
  });
  doc.registerFont('R', FONT_REGULAR);
  doc.registerFont('B', FONT_BOLD);
  doc.registerFont('I', FONT_ITALIC);

  const stream = fs.createWriteStream(OUTPUT_PATH);
  doc.pipe(stream);

  const pageHeaders: string[] = [];
  const chapterPageIndex = new Map<number, number>();
  let tocPageIndex = 0;

  const addContentPage = (header: string): number => {
    doc.addPage();
    pageHeaders.push(header);
    return pageHeaders.length - 1;
  };

  // ==================== TRANG 1: BÌA ====================
  doc.addPage();
  pageHeaders.push('COVER');
  doc.rect(0, 0, PAGE_W, 330).fill(C.navy);
  doc.rect(0, 326, PAGE_W, 6).fill('#D95F02');
  doc.font('B').fontSize(10).fillColor('#93C5FD').text(
    safePdf('GIÁO TRÌNH THỰC CHIẾN · BẢN BIÊN TẬP CHUYÊN SÂU'),
    MX,
    72,
    { width: CW },
  );
  doc.font('B').fontSize(31).fillColor('#FFFFFF').text(
    safePdf('HỌC LÁI XE Ô TÔ SỐ SÀN'),
    MX,
    102,
    { width: CW },
  );
  doc.font('B').fontSize(22).fillColor('#FDE68A').text(
    safePdf('Giáo trình 9 chương không trùng lặp'),
    MX,
    148,
    { width: CW },
  );
  doc.font('R').fontSize(12).fillColor('#E2E8F0').text(
    safePdf('Hợp nhất sâu từ 309 mục nguồn, bổ sung bài chuyên sâu, bảng 9 phương pháp căn xe Toyota Vios 2014–2018, ma trận côn–phanh và đồ thị vòng tua RPM.'),
    MX,
    208,
    { width: CW - 40, lineGap: 4 },
  );

  // Hộp thống kê trang bìa
  const stats = [
    ['9', 'Chương học theo trình tự'],
    [String(UNIFIED_TOTAL_STATS.totalItems), 'Bài sâu không trùng lặp'],
    [String(UNIFIED_TOTAL_STATS.supplemental3D), 'Hình 3D & đồ thị RPM'],
    [`+${UNIFIED_TOTAL_STATS.newlyAdded}`, 'Bài chuyên sâu mới'],
  ];
  const cardW = (CW - 24) / 4;
  stats.forEach(([num, lbl], idx) => {
    const cx = MX + idx * (cardW + 8);
    doc.roundedRect(cx, 378, cardW, 74, 8).fillAndStroke('#FFFFFF', C.border);
    doc.font('B').fontSize(22).fillColor(idx === 3 ? C.pass : C.navy).text(num, cx, 394, {
      width: cardW,
      align: 'center',
      lineBreak: false,
    });
    doc.font('R').fontSize(8.2).fillColor(C.muted).text(safePdf(lbl), cx + 6, 424, {
      width: cardW - 12,
      align: 'center',
    });
  });

  // Lời dẫn gọn
  drawBox(
    doc,
    MX,
    482,
    CW,
    'Nguyên tắc trình bày bản in gọn gàng',
    'Toàn bộ 9 chương đã được biên tập loại bỏ trùng lặp thật sự, giữ rõ các biến thể cần phân biệt và gắn nhãn Kỹ thuật nâng cao cho Rev Matching / Heel-and-Toe. Báo cáo kiểm toán và bảng đối chiếu chi tiết 309 mã nguồn được đặt riêng trên trang Đối chiếu web để bản PDF này tập trung trọn vẹn vào việc học.',
    C.guideBg,
    C.guideBorder,
    C.guide,
    9.4,
  );
  drawBox(
    doc,
    MX,
    566,
    CW,
    'Phạm vi thông số & pháp luật cập nhật',
    'Các điểm căn xe minh họa dựa trên kích thước thực tế Toyota Vios 2014-2017 (rộng 1,70 m) và 2018 (rộng 1,73 m), trục cơ sở 2,55 m, khoảng sáng gầm ~133 mm, chiều cao tham chiếu 1,75-1,78 m (luôn cần tự hiệu chỉnh ghế). Phần biển báo, đèn đỏ, nhường đường căn cứ Luật 36/2024/QH15 và Nghị định 168/2024/NĐ-CP.',
    C.bg,
    C.border,
    C.navy,
    9.0,
  );

  doc.font('R').fontSize(9).fillColor(C.subtle).text(
    safePdf('Bấm trực tiếp vào tên chương trong Mục lục ở trang sau để nhảy nhanh đến chương cần đọc.'),
    MX,
    PAGE_H - 72,
    { width: CW, align: 'center' },
  );

  // ==================== TRANG 2: MỤC LỤC CHÍNH (GIỮ CHỖ ĐỂ GẮN LINK & SỐ TRANG THẬT) ====================
  tocPageIndex = addContentPage('Mục lục tổng thể — 9 chương học thống nhất');
  doc.font('B').fontSize(20).fillColor(C.navy).text(safePdf('MỤC LỤC TỔNG THỂ'), MX, TOP_Y + 6);
  doc.font('R').fontSize(9.5).fillColor(C.subtle).text(
    safePdf('Bấm vào từng dòng để nhảy trực tiếp đến chương tương ứng trong tài liệu PDF.'),
    MX,
    TOP_Y + 34,
  );

  // ==================== NỘI DUNG 9 CHƯƠNG ====================
  for (const bundle of UNIFIED_CHAPTERS) {
    renderChapter(bundle);
  }

  function renderChapter(bundle: UnifiedChapterBundle) {
    const ch = bundle.meta;
    const headerLabel = `Chương ${ch.number}. ${ch.title}`;

    // Trang mở đầu chương + Named Destination
    const chStartPageIdx = addContentPage(headerLabel);
    chapterPageIndex.set(ch.number, chStartPageIdx);
    doc.addNamedDestination(`chapter-${ch.number}`);

    // Banner đầu chương
    doc.roundedRect(MX, TOP_Y, CW, 112, 8).fill(C.navy);
    doc.font('B').fontSize(9.5).fillColor('#93C5FD').text(
      safePdf(`CHƯƠNG ${ch.number} / 9  ·  ${bundle.counts.total} MỤC HỌC  ·  ${bundle.counts.guide} HƯỚNG DẪN  ·  ${bundle.counts.exercise} BÀI TẬP  ·  ${bundle.counts.situation} TÌNH HUỐNG`),
      MX + 16,
      TOP_Y + 18,
      { width: CW - 32 },
    );
    doc.font('B').fontSize(20).fillColor('#FFFFFF').text(safePdf(ch.title), MX + 16, TOP_Y + 38, {
      width: CW - 32,
    });
    const subY = Math.max(TOP_Y + 72, doc.y + 4);
    doc.font('R').fontSize(9.8).fillColor('#E2E8F0').text(safePdf(ch.tagline), MX + 16, subY, {
      width: CW - 32,
    });

    let y = TOP_Y + 128;

    // 1. Mục tiêu kỹ năng cần đạt
    doc.font('B').fontSize(11).fillColor(C.navy).text(safePdf('1. Mục tiêu kỹ năng cần đạt'), MX, y);
    y = doc.y + 5;
    y = drawBox(
      doc,
      MX,
      y,
      CW,
      'Sau khi học xong chương này, em sẽ làm được:',
      ch.objectives.map((o) => `• ${o}`).join('\n'),
      C.passBg,
      C.passBorder,
      C.pass,
      8.6,
    ) + 12;

    // 2. Kiến thức và nguyên lý cần hiểu
    doc.font('B').fontSize(11).fillColor(C.navy).text(safePdf('2. Kiến thức và nguyên lý cần hiểu'), MX, y);
    y = doc.y + 5;
    for (const p of ch.principles) {
      if (y > MAX_Y - 70) {
        addContentPage(headerLabel);
        y = TOP_Y;
      }
      y = drawBox(doc, MX, y, CW, p.heading, p.body, '#FFFFFF', C.border, C.navy, 8.4) + 6;
    }
    y += 6;

    // Tóm tắt điểm quan sát trọng tâm của chương
    if (y > MAX_Y - 90) {
      addContentPage(headerLabel);
      y = TOP_Y;
    }
    doc.font('B').fontSize(11).fillColor(C.navy).text(safePdf('Điểm quan sát và điểm căn trọng tâm'), MX, y);
    y = doc.y + 5;
    y = drawBox(
      doc,
      MX,
      y,
      CW,
      'Mốc nhìn cần nhớ trước khi thực hành',
      ch.observationPoints.map((o) => `• ${o}`).join('\n'),
      C.guideBg,
      C.guideBorder,
      C.guide,
      8.4,
    ) + 12;

    // Bộ hình minh họa 3D phối cảnh bổ sung (chặt chẽ, đúng tỷ lệ Vios)
    if (ch.supplementalVisuals.length > 0) {
      if (y > MAX_Y - 220) {
        addContentPage(headerLabel);
        y = TOP_Y;
      }
      doc.font('B').fontSize(11).fillColor(C.navy).text(safePdf('Hình minh họa 3D phối cảnh bổ sung'), MX, y);
      y = doc.y + 6;
      for (const vid of ch.supplementalVisuals) {
        if (y > MAX_Y - 196) {
          addContentPage(headerLabel);
          y = TOP_Y;
        }
        drawSupplemental3DPdf(doc, vid, MX, y, CW, 190);
        y += 200;
      }
    }

    // Mục lục nhỏ bấm nhảy trong chương
    if (y > MAX_Y - 80) {
      addContentPage(headerLabel);
      y = TOP_Y;
    }
    doc.font('B').fontSize(10).fillColor(C.navy).text(
      safePdf(`Mục lục nhỏ Chương ${ch.number} (${bundle.counts.total} mục học)`),
      MX,
      y,
    );
    y = doc.y + 4;
    const cols = 2;
    const cwHalf = (CW - 10) / cols;
    let colIdx = 0;
    let rowY = y;
    for (const it of bundle.allItems) {
      if (rowY > MAX_Y - 18) {
        addContentPage(headerLabel);
        rowY = TOP_Y;
      }
      const x = MX + colIdx * (cwHalf + 10);
      doc.font('R').fontSize(7.6).fillColor(C.guide).text(
        safePdf(`${it.newCode}. ${it.title}`),
        x,
        rowY,
        { width: cwHalf, height: 11, ellipsis: true, lineBreak: false },
      );
      if (colIdx === 1) {
        colIdx = 0;
        rowY += 12.5;
      } else {
        colIdx = 1;
      }
    }
    y = (colIdx === 1 ? rowY + 18 : rowY + 10);

    // Chương 2: Chẩn đoán 6 triệu chứng khởi hành + Bảng 9 tiêu chí chuyển số
    if (ch.number === 2) {
      addContentPage(`${headerLabel} · Chẩn đoán khởi hành & 9 tiêu chí sang số`);
      y = TOP_Y;
      doc.font('B').fontSize(12).fillColor(C.navy).text(
        safePdf('Chẩn đoán nhanh 6 triệu chứng khi khởi hành đường bằng'),
        MX,
        y,
      );
      y = doc.y + 6;
      for (const s of LAUNCH_6_SYMPTOMS) {
        if (y > MAX_Y - 76) {
          addContentPage(`${headerLabel} · Chẩn đoán khởi hành`);
          y = TOP_Y;
        }
        y = drawBox(
          doc,
          MX,
          y,
          CW,
          s.symptom,
          `Nguyên nhân: ${s.likelyCause}\nXử lý ngay: ${s.immediateFix}\nPhòng tránh: ${s.prevention}`,
          '#FFFFFF',
          C.border,
          C.guide,
          7.9,
        ) + 5;
      }
      addContentPage(`${headerLabel} · Bảng 9 điểm cho từng cặp chuyển số`);
      y = TOP_Y;
      doc.font('B').fontSize(12).fillColor(C.navy).text(
        safePdf('Bảng 9 điểm kỹ thuật cho từng cặp chuyển số (linh hoạt theo vòng tua & tải)'),
        MX,
        y,
      );
      y = doc.y + 6;
      for (const g of GEAR_SHIFT_PAIR_GUIDES) {
        if (y > MAX_Y - 110) {
          addContentPage(`${headerLabel} · Bảng 9 điểm cho từng cặp chuyển số`);
          y = TOP_Y;
        }
        const tag = g.isAdvanced ? '  [KỸ THUẬT NÂNG CAO]' : '';
        const body = [
          `Khi nào sang: ${g.whenToShift} | Tham khảo: ${g.speedAndRpm}`,
          `Nhả ga: ${g.releaseGas} | Đạp côn: ${g.pressClutch} | Tay số: ${g.shifterAction}`,
          `Nhả côn: ${g.releaseClutch} | Mở ga lại: ${g.reapplyGas}`,
          `Cảm giác đúng: ${g.rightFeel} | Vì sao giật: ${g.whyJerks}`,
        ].join('\n');
        y = drawBox(
          doc,
          MX,
          y,
          CW,
          `${g.title}${tag}`,
          body,
          g.isAdvanced ? C.safetyBg : '#FFFFFF',
          g.isAdvanced ? C.safetyBorder : C.border,
          g.isAdvanced ? C.safety : C.navy,
          7.7,
        ) + 6;
      }
    }

    // Chương 3: Ma trận 12 tình huống côn-phanh + Bảng tra cứu nhanh + 8 câu hỏi phanh/ABS
    if (ch.number === 3) {
      addContentPage(`${headerLabel} · Ma trận 12 tình huống côn – phanh`);
      y = TOP_Y;
      doc.font('B').fontSize(12).fillColor(C.navy).text(
        safePdf('Ma trận 12 tình huống phối hợp Côn – Phanh (6 câu hỏi kỹ thuật)'),
        MX,
        y,
      );
      y = doc.y + 6;
      for (const r of CLUTCH_BRAKE_12_MATRIX) {
        if (y > MAX_Y - 78) {
          addContentPage(`${headerLabel} · Ma trận 12 tình huống côn – phanh`);
          y = TOP_Y;
        }
        const body = [
          `Cắt côn ngay: ${r.pressClutchNow} | Ưu tiên trước: ${r.gasOrBrakeFirst} | Giữ số phanh: ${r.canKeepGearBrake}`,
          `Khi cắt côn chống chết máy: ${r.whenClutchToAvoidStall}`,
          `Cần về số: ${r.needDownshift} | Giữ côn suốt: ${r.holdClutchEntireTime}`,
        ].join('\n');
        y = drawBox(doc, MX, y, CW, r.situation, body, '#FFFFFF', C.border, C.navy, 7.6) + 5;
      }
      addContentPage(`${headerLabel} · Bảng tra cứu nhanh thao tác`);
      y = TOP_Y;
      doc.font('B').fontSize(12).fillColor(C.navy).text(
        safePdf('Bảng tra cứu nhanh thao tác Ga – Côn – Phanh – Số'),
        MX,
        y,
      );
      y = doc.y + 6;
      for (const q of QUICK_ACTION_TABLE) {
        if (y > MAX_Y - 64) {
          addContentPage(`${headerLabel} · Bảng tra cứu nhanh thao tác`);
          y = TOP_Y;
        }
        y = drawBox(
          doc,
          MX,
          y,
          CW,
          `${q.situation}  ·  ${q.gear}`,
          `Ga: ${q.gas} | Côn: ${q.clutch} | Phanh: ${q.brake}\nLưu ý: ${q.note}`,
          C.guideBg,
          C.guideBorder,
          C.guide,
          7.8,
        ) + 5;
      }
      addContentPage(`${headerLabel} · 8 câu hỏi phanh & ABS`);
      y = TOP_Y;
      doc.font('B').fontSize(12).fillColor(C.navy).text(
        safePdf('Bảng tham khảo: 8 câu hỏi nền tảng về phanh và ABS'),
        MX,
        y,
      );
      y = doc.y + 8;
      for (const qa of BRAKING_CORE_QAS) {
        if (y > MAX_Y - 84) {
          addContentPage(`${headerLabel} · 8 câu hỏi phanh & ABS`);
          y = TOP_Y;
        }
        y = drawBox(
          doc,
          MX,
          y,
          CW,
          qa.question,
          `${qa.shortAnswer}\n${qa.explanation}`,
          '#FFFFFF',
          C.border,
          C.guide,
          8.1,
        ) + 6;
      }
    }

    // Chương 4: 8 kịch bản đánh lái và vào cua
    if (ch.number === 4) {
      addContentPage(`${headerLabel} · 8 kịch bản đánh lái và vào cua`);
      y = TOP_Y;
      doc.font('B').fontSize(12).fillColor(C.navy).text(
        safePdf('8 kịch bản đánh lái và vào cua phân biệt rõ'),
        MX,
        y,
      );
      y = doc.y + 6;
      for (const sc of STEERING_8_SCENARIOS) {
        if (y > MAX_Y - 92) {
          addContentPage(`${headerLabel} · 8 kịch bản đánh lái và vào cua`);
          y = TOP_Y;
        }
        const body = [
          `Chọn số: ${sc.gearChoice} | Tốc độ: ${sc.speedNote}`,
          `Tay lái: ${sc.steeringAction}`,
          `Nhìn đâu: ${sc.lookWhere} | Thân xe: ${sc.bodyControl}`,
        ].join('\n');
        y = drawBox(doc, MX, y, CW, sc.title, body, '#FFFFFF', C.border, C.navy, 7.8) + 5;
      }
    }

    // Chương 5: Quy trình 9 bước tự hiệu chỉnh + 9 phương pháp căn xe × 8 tiêu chí
    if (ch.number === 5) {
      addContentPage(`${headerLabel} · 9 bước tự hiệu chỉnh Vios`);
      y = TOP_Y;
      doc.font('B').fontSize(12).fillColor(C.navy).text(
        safePdf('Quy trình 9 bước tự hiệu chỉnh căn xe Toyota Vios 2014–2018 (sân vắng)'),
        MX,
        y,
      );
      y = doc.y + 6;
      for (const st of VIOS_CALIBRATION_9_STEPS) {
        if (y > MAX_Y - 58) {
          addContentPage(`${headerLabel} · 9 bước tự hiệu chỉnh Vios`);
          y = TOP_Y;
        }
        y = drawBox(
          doc,
          MX,
          y,
          CW,
          `Bước ${st.step}: ${st.title}`,
          st.detail,
          C.passBg,
          C.passBorder,
          C.pass,
          8.0,
        ) + 4;
      }
      addContentPage(`${headerLabel} · 9 phương pháp căn xe × 8 tiêu chí`);
      y = TOP_Y;
      doc.font('B').fontSize(12).fillColor(C.navy).text(
        safePdf('Phân tích chuyên sâu 9 phương pháp căn xe Vios (8 tiêu chí mỗi cách)'),
        MX,
        y,
      );
      y = doc.y + 6;
      for (const m of VIOS_9_ALIGNMENT_METHODS) {
        if (y > MAX_Y - 122) {
          addContentPage(`${headerLabel} · 9 phương pháp căn xe × 8 tiêu chí`);
          y = TOP_Y;
        }
        const body = [
          `Nguyên lý: ${m.principle}`,
          `Cách tìm điểm: ${m.howToFindPoint} | Quan sát: ${m.observationGuide}`,
          `Tự kiểm chứng: ${m.howToCalibrate}`,
          `Nên dùng: ${m.whenToUse} | Không nên: ${m.whenNotToUse}`,
          `Lỗi hay gặp: ${m.commonError} | Kiểm tra gương: ${m.mirrorRecheckTip}`,
        ].join('\n');
        y = drawBox(doc, MX, y, CW, m.name, body, '#FFFFFF', C.border, C.navy, 7.6) + 6;
      }
    }

    // 3. Hướng dẫn thao tác từng bước
    if (bundle.guideItems.length > 0) {
      addContentPage(`${headerLabel} · 3. Hướng dẫn thao tác`);
      y = TOP_Y;
      doc.font('B').fontSize(12.5).fillColor(C.navy).text(
        safePdf(`3. Hướng dẫn thao tác từng bước (${bundle.guideItems.length} mục)`),
        MX,
        y,
      );
      y = doc.y + 8;
      for (const item of bundle.guideItems) {
        y = renderItem(doc, item, y, `${headerLabel} · Hướng dẫn`, addContentPage);
      }
    }

    // 6. Bài tập thực hành từ dễ đến khó
    if (y > MAX_Y - 120 || bundle.guideItems.length > 0) {
      addContentPage(`${headerLabel} · 6. Bài tập thực hành`);
      y = TOP_Y;
    }
    doc.font('B').fontSize(12.5).fillColor(C.navy).text(
      safePdf('6. Bài tập thực hành từ dễ đến khó'),
      MX,
      y,
    );
    y = doc.y + 8;
    for (const ex of ch.exercises) {
      if (y > MAX_Y - 82) {
        addContentPage(`${headerLabel} · 6. Bài tập thực hành`);
        y = TOP_Y;
      }
      y = drawBox(
        doc,
        MX,
        y,
        CW,
        `Mức ${ex.level} · ${ex.title}`,
        `Chuẩn bị: ${ex.setup}\nMục tiêu: ${ex.goal}\nĐạt khi: ${ex.passCriteria}`,
        '#FFFFFF',
        C.border,
        ex.level === 'Dễ' ? C.pass : ex.level === 'Vừa' ? C.safety : C.danger,
        8.2,
      ) + 6;
    }
    for (const item of bundle.exerciseItems) {
      y = renderItem(doc, item, y, `${headerLabel} · Bài tập`, addContentPage);
    }

    // 7. Tình huống giao thông thuộc chương
    if (bundle.situationItems.length > 0) {
      addContentPage(`${headerLabel} · 7. Tình huống thuộc chương`);
      y = TOP_Y;
      doc.font('B').fontSize(12.5).fillColor(C.navy).text(
        safePdf(`7. Tình huống giao thông thuộc chương (${bundle.situationItems.length} tình huống)`),
        MX,
        y,
      );
      y = doc.y + 8;
      for (const item of bundle.situationItems) {
        y = renderItem(doc, item, y, `${headerLabel} · Tình huống`, addContentPage);
      }
    }

    // 8, 9, 10: Lỗi hay gặp, Mẹo giáo viên, Checklist tự đánh giá
    if (y > MAX_Y - 220) {
      addContentPage(`${headerLabel} · Tổng kết chương`);
      y = TOP_Y;
    } else {
      y += 10;
    }
    doc.font('B').fontSize(11.5).fillColor(C.navy).text(safePdf('8. Lỗi thường gặp và cách sửa nhanh'), MX, y);
    y = doc.y + 5;
    y = drawBox(
      doc,
      MX,
      y,
      CW,
      'Tránh lỗi để tiến bộ nhanh',
      ch.commonMistakes.map((m) => `• Lỗi: ${m.mistake}\n  Sửa: ${m.fix}`).join('\n'),
      C.dangerBg,
      C.dangerBorder,
      C.danger,
      8.1,
    ) + 10;

    if (y > MAX_Y - 110) {
      addContentPage(`${headerLabel} · Tổng kết chương`);
      y = TOP_Y;
    }
    doc.font('B').fontSize(11.5).fillColor(C.navy).text(safePdf('9. Mẹo và kinh nghiệm của giáo viên'), MX, y);
    y = doc.y + 5;
    y = drawBox(
      doc,
      MX,
      y,
      CW,
      'Nhắc gọn như ngồi ghế phụ',
      ch.instructorTips.map((t) => `• ${t}`).join('\n'),
      C.safetyBg,
      C.safetyBorder,
      C.safety,
      8.3,
    ) + 10;

    if (y > MAX_Y - 110) {
      addContentPage(`${headerLabel} · Tổng kết chương`);
      y = TOP_Y;
    }
    doc.font('B').fontSize(11.5).fillColor(C.navy).text(safePdf('10. Checklist tự đánh giá sau khi học'), MX, y);
    y = doc.y + 5;
    drawBox(
      doc,
      MX,
      y,
      CW,
      'Đánh dấu khi đã thực hiện tự tin',
      ch.checklist.map((c) => `[  ]  ${c}`).join('\n'),
      C.passBg,
      C.passBorder,
      C.pass,
      8.3,
    );
  }

  // ==================== PASS 2: GHI MỤC LỤC BẤM NHẢY & ĐÁNH SỐ TRANG ====================
  // (Báo cáo kiểm toán & đối chiếu 309 mã nguồn được đặt riêng trên web để PDF luôn gọn nhẹ)
  const range = doc.bufferedPageRange();
  const totalPages = range.count;

  doc.switchToPage(tocPageIndex);
  let ty = TOP_Y + 64;
  for (const ch of UNIFIED_CHAPTERS) {
    const targetPageIdx = chapterPageIndex.get(ch.meta.number) ?? 0;
    const rowH = 58;
    doc.roundedRect(MX, ty, CW, rowH, 6).fillAndStroke('#FFFFFF', C.border);
    doc.font('B').fontSize(9.5).fillColor(C.guide).text(
      safePdf(`Chương ${ch.meta.number}`),
      MX + 12,
      ty + 11,
      { width: 64, lineBreak: false },
    );
    doc.font('B').fontSize(11).fillColor(C.navy).text(
      safePdf(ch.meta.title),
      MX + 80,
      ty + 10,
      { width: CW - 148, lineBreak: false, ellipsis: true },
    );
    doc.font('R').fontSize(8.2).fillColor(C.muted).text(
      safePdf(`${ch.counts.total} bài sâu (${ch.counts.guide} hướng dẫn · ${ch.counts.exercise} bài tập · ${ch.counts.situation} tình huống)  ·  ${ch.meta.tagline}`),
      MX + 80,
      ty + 30,
      { width: CW - 148, lineBreak: false, ellipsis: true },
    );
    doc.font('B').fontSize(10).fillColor(C.navy).text(
      `Tr. ${targetPageIdx + 1}`,
      PAGE_W - MX - 60,
      ty + 20,
      { width: 48, align: 'right', lineBreak: false },
    );
    doc.link(MX, ty, CW, rowH, { GoTo: `chapter-${ch.meta.number}` } as never);
    ty += rowH + 9;
  }

  // Ghi chú cuối mục lục hướng người đọc về trang Đối chiếu web
  drawBox(
    doc,
    MX,
    ty + 6,
    CW,
    'Lưu ý tra cứu mã gốc & báo cáo biên tập',
    'Toàn bộ 309 mã nguồn cũ (giữ nguyên, đã hợp nhất, đã loại bỏ trùng kèm lý do) và bộ lọc tra cứu nhanh được đặt tại trang "Đối chiếu" trên phiên bản web để giữ file PDF gọn, tập trung trọn vẹn vào bài học.',
    C.guideBg,
    C.guideBorder,
    C.guide,
    8.3,
  );

  // Vẽ header/footer chuẩn cho toàn bộ trang (trừ bìa)
  for (let i = 1; i < totalPages; i++) {
    doc.switchToPage(i);
    drawChrome(doc, pageHeaders[i] ?? 'Giáo trình Học Lái Xe Ô Tô Số Sàn', i + 1, totalPages);
  }

  doc.end();
  await new Promise<void>((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  const sizeKB = Math.round(fs.statSync(OUTPUT_PATH).size / 1024);
  console.log(`✓ Generated ${UNIFIED_PDF_FILENAME} (${sizeKB} KB, ${totalPages} pages)`);
  console.log(`  Chapter start pages:`, Object.fromEntries([...chapterPageIndex.entries()].map(([k, v]) => [`Ch ${k}`, v + 1])));
}

function renderItem(
  doc: PDFDoc,
  item: UnifiedItem,
  startY: number,
  pageHeader: string,
  addContentPage: (h: string) => number,
): number {
  let y = startY;
  // Tính xem tiêu đề + đoạn mở có vừa trang không
  if (y > MAX_Y - 125) {
    addContentPage(pageHeader);
    y = TOP_Y;
  }

  // Đầu mục — CHỈ số mục mới, KHÔNG in mã cũ cạnh tiêu đề
  const extraBadges = [
    item.isAdvanced ? 'KỸ THUẬT NÂNG CAO' : '',
    item.isNewDeepLesson ? 'BỔ SUNG MỚI' : '',
  ].filter(Boolean).join(' · ');
  doc.roundedRect(MX, y, CW, 34, 5).fillAndStroke(item.isAdvanced ? C.safetyBg : '#F1F5F9', item.isAdvanced ? C.safetyBorder : C.border);
  doc.font('B').fontSize(8.2).fillColor(item.isAdvanced ? C.safety : C.guide).text(
    safePdf(`${item.newCode}  ·  ${ROLE_VI[item.role]}${extraBadges ? '  ·  ' + extraBadges : ''}${item.topicTag ? '  ·  ' + item.topicTag : ''}`),
    MX + 10,
    y + 6,
    { width: CW - 20, lineBreak: false, ellipsis: true },
  );
  doc.font('B').fontSize(10.2).fillColor(C.navy).text(
    safePdf(item.title),
    MX + 10,
    y + 18,
    { width: CW - 20, lineBreak: false, ellipsis: true },
  );
  y += 40;

  // Tóm tắt
  doc.font('R').fontSize(8.4).fillColor(C.text);
  const sumStr = safePdf(item.summary);
  const sumH = doc.heightOfString(sumStr, { width: CW, lineGap: 1.5 });
  if (y + sumH > MAX_Y - 20) {
    addContentPage(pageHeader);
    y = TOP_Y;
  }
  doc.text(sumStr, MX, y, { width: CW, lineGap: 1.5 });
  y += sumH + 6;

  // Hình 3D từ chuyên đề K1-K6 (giữ đầy đủ)
  if (item.masteryVisualIds && item.masteryVisualIds.length > 0) {
    const firstSpec = getMasteryVisualById(item.masteryVisualIds[0]);
    if (firstSpec) {
      if (y + 150 > MAX_Y) {
        addContentPage(pageHeader);
        y = TOP_Y;
      }
      drawMasteryKVisualPdf(doc, firstSpec, MX, y, CW, 142);
      y += 150;
    }
  }

  // Khung hình 3D tình huống từ kho 120 tình huống
  if (item.handbookCode) {
    const hb = getHandbookScenarioSource(item.handbookCode);
    if (hb) {
      if (y + 122 > MAX_Y) {
        addContentPage(pageHeader);
        y = TOP_Y;
      }
      const fw = (CW - 8) / 2;
      drawHandbook3DFramePdf(doc, hb.visual, 'pov-detect', MX, y, fw, 114);
      drawHandbook3DFramePdf(doc, hb.visual, 'trajectory', MX + fw + 8, y, fw, 114);
      y += 120;
    }
  }

  // Các bước thao tác
  if (item.steps.length > 0) {
    const stepText = item.steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n');
    doc.font('R').fontSize(8.2);
    const estH = doc.heightOfString(safePdf(stepText), { width: CW - 20, lineGap: 1.4 }) + 26;
    if (y + estH > MAX_Y && estH < MAX_Y - TOP_Y) {
      addContentPage(pageHeader);
      y = TOP_Y;
    }
    y = drawBox(doc, MX, y, CW, 'Cách làm từng bước', stepText, '#FFFFFF', C.border, C.navy, 8.1) + 5;
  }

  // 9 câu hỏi đánh lái (nếu có)
  if (item.corner9 && item.corner9.length > 0) {
    const txt = item.corner9.map((c) => `• ${c.label}: ${c.value}`).join('\n');
    if (y + 100 > MAX_Y) {
      addContentPage(pageHeader);
      y = TOP_Y;
    }
    y = drawBox(doc, MX, y, CW, '9 câu hỏi vào cua', txt, C.guideBg, C.guideBorder, C.guide, 7.8) + 5;
  }

  // Biến thể hợp nhất (nếu có — không in mã cũ)
  if (item.variants && item.variants.length > 0) {
    const vText = item.variants.map((v) => `• ${v.label}: ${v.detail}`).join('\n');
    doc.font('R').fontSize(7.6);
    const vEst = doc.heightOfString(safePdf(vText), { width: CW - 20, lineGap: 1.2 }) + 24;
    if (y + vEst > MAX_Y && vEst < 220) {
      addContentPage(pageHeader);
      y = TOP_Y;
    }
    y = drawBox(doc, MX, y, CW, 'Các biến thể cần phân biệt rõ', vText, C.bg, C.border, C.navy, 7.6) + 5;
  }

  // Lỗi + mẹo gọn trên 1 hộp
  const bottomParts: string[] = [];
  if (item.lookAt) bottomParts.push(`Quan sát: ${item.lookAt}`);
  if (item.commonMistake) bottomParts.push(`Lỗi hay gặp: ${item.commonMistake}`);
  if (item.quickFix) bottomParts.push(`Sửa nhanh: ${item.quickFix}`);
  if (item.tips.length > 0) bottomParts.push(`Mẹo: ${item.tips[0]}`);
  if (bottomParts.length > 0) {
    const txt = bottomParts.join('\n');
    doc.font('R').fontSize(7.9);
    const estH = doc.heightOfString(safePdf(txt), { width: CW - 20, lineGap: 1.3 }) + 24;
    if (y + estH > MAX_Y && estH < 180) {
      addContentPage(pageHeader);
      y = TOP_Y;
    }
    y = drawBox(doc, MX, y, CW, 'Ghi nhớ nhanh', txt, C.safetyBg, C.safetyBorder, C.safety, 7.9) + 10;
  } else {
    y += 8;
  }

  return y;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
