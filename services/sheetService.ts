
import { AttendanceRecord } from '../types';

/**
 * [관리자 설정 가이드]
 * 1. 구글 스프레드시트 열기 -> 확장 프로그램 -> Apps Script 클릭
 * 2. 아래 코드를 복사해서 붙여넣기:
 * 
 * function doPost(e) {
 *   var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *   var data = JSON.parse(e.postData.contents);
 *   sheet.appendRow([new Date(), data.name, data.studentId]);
 *   return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
 *     .setMimeType(ContentService.MimeType.JSON);
 * }
 * 
 * 3. 배포 -> 새 배포 -> 웹 앱 (액세스 권한: 모든 사용자)
 * 4. 생성된 '웹 앱 URL'을 아래 GOOGLE_SCRIPT_URL 변수에 붙여넣으세요.
 */

// --- 이 부분에 본인의 Google Apps Script URL을 붙여넣으세요 ---
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby796tlw9d0iW9uZa25RKfHLcgIy8-riW5mHVWsmjI7aYw_g8uXUuK_eU_mIpJ5VrG3qA/exec'; 

export const submitToGoogleSheet = async (name: string, studentId: string): Promise<boolean> => {
  // URL이 설정되지 않았거나 기본값인 경우 시뮬레이션 모드로 동작 (테스트용)
  const isDemoMode = !GOOGLE_SCRIPT_URL || !GOOGLE_SCRIPT_URL.startsWith('https://script.google.com');

  if (isDemoMode) {
    console.warn("⚠️ Google Script URL이 설정되지 않았습니다. 시뮬레이션 모드로 동작합니다.");
    return new Promise((resolve) => setTimeout(() => resolve(true), 1500));
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Apps Script의 CORS 정책 대응
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, studentId }),
    });

    // no-cors 모드에서는 응답 본문을 읽을 수 없지만, 에러가 없으면 성공으로 간주합니다.
    return true;
  } catch (error) {
    console.error("❌ 스프레드시트 전송 에러:", error);
    return false;
  }
};
