import { IMAGE_REGISTRY, IMAGE_REGISTRY_LIST } from './imageRegistry';
import { LESSONS_A_TO_D } from './manualGroupsAD';
import { LESSONS_E_TO_H } from './manualGroupsEH';
import type { ManualGroupId, ManualGroupMeta, PracticalLesson } from '../types/manual';
import type { TextbookImageKey } from './assets';

export const MANUAL_GROUPS: ManualGroupMeta[] = [
  {
    id: 'A',
    shortTitle: 'Làm quen xe',
    title: 'Nhóm A · Làm quen xe trong 10–15 phút',
    subtitle: 'Chỉnh ghế, 3 gương, vô lăng, bàn đạp, cần số và kiểm tra trước khi đi.',
    focusRule: 'Ngồi đúng tầm côn và chỉnh gương chuẩn trước khi nổ máy.',
  },
  {
    id: 'B',
    shortTitle: 'Côn – ga – phanh',
    title: 'Nhóm B · Côn – ga – phanh – chuyển số',
    subtitle: 'Điểm bắt côn, khởi hành êm, lên/về số, dừng không chúi, bò đường đông & dốc.',
    focusRule: 'Nghe tiếng máy và cảm nhận lực kéo — không áp cứng một tốc độ cho mọi xe.',
  },
  {
    id: 'C',
    shortTitle: 'Căn xe',
    title: 'Nhóm C · Căn xe và ước lượng khoảng cách',
    subtitle: 'Bánh trái/phải, tâm xe, đầu/đuôi, cổng hẹp, tránh xe ngược chiều, trụ A & điểm mù.',
    focusRule: 'Mọi mốc căn xe trên kính đều phải hiệu chỉnh lại trên đúng chiếc xe bạn lái.',
  },
  {
    id: 'D',
    shortTitle: 'Vô lăng',
    title: 'Nhóm D · Điều khiển vô lăng',
    subtitle: 'Giữ thẳng, chỉnh nhỏ, đánh/trả lái, rẽ vuông góc, rẽ hẹp, quay đầu 3 đỏ & tránh chướng ngại.',
    focusRule: 'Bánh sau đi hẹp hơn bánh trước; gặp bất ngờ luôn phanh thẳng trước.',
  },
  {
    id: 'E',
    shortTitle: 'Đi đường thực tế',
    title: 'Nhóm E · Đi đường thực tế tại Việt Nam',
    subtitle: 'Phố đông, chợ, trường học, giao lộ, đèn, vòng xuyến, CSGT, đường sắt, quốc lộ & cao tốc.',
    focusRule: 'Tầm nhìn bị che ở đâu, giảm tốc độ và thủ sẵn chân phanh ở đó.',
  },
  {
    id: 'F',
    shortTitle: 'Vượt xe & giữ KC',
    title: 'Nhóm F · Vượt xe và giữ khoảng cách',
    subtitle: 'Điều kiện được/cấm vượt, xe đối diện đang chạy, 5 giai đoạn vượt, hủy vượt & giữ khoảng cách.',
    focusRule: 'Xe đối diện cũng đang lao tới — không chắc dư thì chờ, thấy bất thường thì HỦY VƯỢT.',
  },
  {
    id: 'G',
    shortTitle: 'Lùi & đỗ xe',
    title: 'Nhóm G · Lùi và đỗ xe',
    subtitle: 'Lùi thẳng, lùi cong, lùi cổng, ghép dọc, ghép ngang, đỗ dốc và khi nào xuống kiểm tra.',
    focusRule: 'Dừng hẳn mới vào số R; nghi ngờ khuất tầm nhìn là xuống xe kiểm tra trực tiếp.',
  },
  {
    id: 'H',
    shortTitle: 'Nguy hiểm',
    title: 'Nhóm H · Tình huống nguy hiểm & sự cố',
    subtitle: 'Phanh gấp, trẻ em, chói pha, mù/khói, trơn trượt, ngập sâu, nổ lốp, mất phanh, quá nhiệt & hỏng xe.',
    focusRule: 'Luôn nắm 3 ý: Dấu hiệu sớm — Việc cần làm — Việc tuyệt đối tránh.',
  },
];

export const ALL_MANUAL_LESSONS: PracticalLesson[] = [...LESSONS_A_TO_D, ...LESSONS_E_TO_H];

export function getLessonsByGroup(groupId: ManualGroupId): PracticalLesson[] {
  return ALL_MANUAL_LESSONS.filter((lesson) => lesson.groupId === groupId).sort(
    (a, b) => a.order - b.order,
  );
}

export function getGroupMeta(groupId: ManualGroupId): ManualGroupMeta {
  return MANUAL_GROUPS.find((g) => g.id === groupId) ?? MANUAL_GROUPS[0];
}

export function getLessonById(id: string): PracticalLesson | undefined {
  return ALL_MANUAL_LESSONS.find((lesson) => lesson.id === id);
}

export function searchLessons(query: string): PracticalLesson[] {
  const q = query.trim().toLowerCase();
  if (!q) return ALL_MANUAL_LESSONS;
  return ALL_MANUAL_LESSONS.filter((l) => {
    const haystack = [
      l.id,
      l.title,
      l.knowledgeTag,
      l.situation,
      l.steps.join(' '),
      l.lookAt,
      l.handsFeet,
      l.rightSigns,
      l.commonMistakes,
      l.howToFix,
      l.quickTip,
      l.earlyWarning ?? '',
      l.avoidAction ?? '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export interface ImageAuditReport {
  totalLessons: number;
  totalRegistryImages: number;
  approvedCount: number;
  heldOutCount: number;
  unverifiedPhotoCount: number;
  aiSimulatedCount: number;
  diagramLessonCount: number;
  usedImagesCount: number;
  duplicateUsages: Array<{ imageId: TextbookImageKey; lessons: string[] }>;
  unassignedImages: TextbookImageKey[];
  registryMismatches: Array<{ imageId: TextbookImageKey; expected: string; actual: string[] }>;
  passed: boolean;
}

/**
 * Cổng kiểm duyệt ảnh 1–1 tự động: chặn tuyệt đối trùng lặp ảnh giữa 2 bài học khác nhau
 * và chặn sử dụng ảnh đã đánh dấu held-out.
 */
export function runImageAudit(): ImageAuditReport {
  const usageMap = new Map<TextbookImageKey, string[]>();
  let diagramLessonCount = 0;

  for (const lesson of ALL_MANUAL_LESSONS) {
    if (lesson.diagramId) diagramLessonCount += 1;
    const seenInSameLesson = new Set<TextbookImageKey>();
    for (const imgId of lesson.imageIds) {
      if (seenInSameLesson.has(imgId)) {
        const list = usageMap.get(imgId) ?? [];
        list.push(`${lesson.id} (trùng ngay trong bài)`);
        usageMap.set(imgId, list);
        continue;
      }
      seenInSameLesson.add(imgId);
      const list = usageMap.get(imgId) ?? [];
      list.push(lesson.id);
      usageMap.set(imgId, list);
    }
  }

  const duplicateUsages: Array<{ imageId: TextbookImageKey; lessons: string[] }> = [];
  const unassignedImages: TextbookImageKey[] = [];
  const registryMismatches: Array<{ imageId: TextbookImageKey; expected: string; actual: string[] }> = [];

  for (const entry of IMAGE_REGISTRY_LIST) {
    const actual = usageMap.get(entry.id) ?? [];
    if (entry.auditStatus === 'held-out') {
      if (actual.length > 0) {
        registryMismatches.push({
          imageId: entry.id,
          expected: '(held-out — không được gắn vào bài)',
          actual,
        });
      }
      continue;
    }
    if (actual.length === 0) {
      unassignedImages.push(entry.id);
    } else if (actual.length > 1) {
      duplicateUsages.push({ imageId: entry.id, lessons: actual });
    }
    const expectedList = entry.assignedLesson === 'unassigned' ? [] : [entry.assignedLesson];
    if (actual.join(',') !== expectedList.join(',')) {
      registryMismatches.push({
        imageId: entry.id,
        expected: entry.assignedLesson,
        actual,
      });
    }
  }

  // Kiểm tra chắc chắn mọi imageId trong bài đều có trong registry
  for (const [imgId, lessons] of usageMap.entries()) {
    if (!(imgId in IMAGE_REGISTRY)) {
      registryMismatches.push({ imageId: imgId, expected: '(missing in registry)', actual: lessons });
    }
  }

  const approvedList = IMAGE_REGISTRY_LIST.filter((e) => e.auditStatus === 'approved');
  const heldOutCount = IMAGE_REGISTRY_LIST.filter((e) => e.auditStatus === 'held-out').length;
  const unverifiedPhotoCount = approvedList.filter((e) => e.source === 'unverified-photo').length;
  const aiSimulatedCount = approvedList.filter((e) => e.source === 'ai-simulated').length;

  return {
    totalLessons: ALL_MANUAL_LESSONS.length,
    totalRegistryImages: IMAGE_REGISTRY_LIST.length,
    approvedCount: approvedList.length,
    heldOutCount,
    unverifiedPhotoCount,
    aiSimulatedCount,
    diagramLessonCount,
    usedImagesCount: usageMap.size,
    duplicateUsages,
    unassignedImages,
    registryMismatches,
    passed: duplicateUsages.length === 0 && registryMismatches.length === 0,
  };
}
