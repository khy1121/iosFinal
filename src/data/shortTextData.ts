import type { ShortTextQuestion } from "../types";

// 단답형 문제은행 — CH09~14 직접 시험범위 핵심 용어/메서드/키워드.
// 답은 한 단어 또는 짧은 식별자. answers에 허용 표기를 모두 넣음(대소문자 무시).
export const shortTextQuestions: ShortTextQuestion[] = [
  // ===== CH09 TableView / CollectionView =====
  {
    id: "st-01",
    chapter: "CH09",
    prompt: "UITableView에서 '몇 개의 행/어떤 셀'을 표시할지 공급하는 프로토콜 이름은?",
    answers: ["UITableViewDataSource", "dataSource"],
    hint: "Table + View + 데이터 공급원.",
  },
  {
    id: "st-02",
    chapter: "CH09",
    prompt: "행 선택·높이·편집 등 사용자 동작을 위임받는 UITableView 프로토콜 이름은?",
    answers: ["UITableViewDelegate", "delegate"],
    hint: "Table + View + 위임자.",
  },
  {
    id: "st-03",
    chapter: "CH09",
    prompt: "재사용 셀을 식별자와 함께 테이블뷰에 등록하는 메서드 이름은?",
    answers: ["register", "register(_:forCellReuseIdentifier:)"],
    hint: "영어로 '등록하다'.",
  },
  {
    id: "st-04",
    chapter: "CH09",
    prompt: "재사용 큐에서 셀을 꺼내올 때 호출하는 메서드 이름은? (dequeue...)",
    answers: ["dequeueReusableCell"],
    hint: "dequeue + Reusable + Cell.",
  },
  {
    id: "st-05",
    chapter: "CH09",
    prompt: "테이블뷰가 현재 편집 모드인지 나타내는 Bool 프로퍼티 이름은?",
    answers: ["isEditing"],
    hint: "is + Editing.",
  },
  {
    id: "st-06",
    chapter: "CH09",
    prompt: "셀 삭제·이동 후 테이블 전체를 다시 그리는 메서드 이름은?",
    answers: ["reloadData"],
    hint: "reload + Data.",
  },
  {
    id: "st-07",
    chapter: "CH09",
    prompt: "셀 재사용 시 contentView의 자식 뷰들을 부모에서 제거하는 메서드 이름은?",
    answers: ["removeFromSuperview"],
    hint: "remove + From + Superview.",
  },
  {
    id: "st-08",
    chapter: "CH09",
    prompt: "CollectionView에서 셀 크기(sizeForItemAt)를 지정하려면 채택해야 하는 프로토콜 이름은?",
    answers: ["UICollectionViewDelegateFlowLayout"],
    hint: "Delegate + FlowLayout.",
  },

  // ===== CH10 Master-Detail / Camera / Keyboard / Segue =====
  {
    id: "st-09",
    chapter: "CH10",
    prompt: "카메라/사진앨범에서 이미지를 선택하는 데 사용하는 컨트롤러 클래스 이름은?",
    answers: ["UIImagePickerController"],
    hint: "UI + Image + Picker + Controller.",
  },
  {
    id: "st-10",
    chapter: "CH10",
    prompt: "사진 선택 완료 시 info에서 원본 이미지를 꺼내는 InfoKey 이름은?",
    answers: ["originalImage", ".originalImage"],
    hint: "original + Image.",
  },
  {
    id: "st-11",
    chapter: "CH10",
    prompt: "현재 화면에 띄운 picker나 모달을 닫는 메서드 이름은?",
    answers: ["dismiss"],
    hint: "present의 반대.",
  },
  {
    id: "st-12",
    chapter: "CH10",
    prompt: "키보드가 나타날 때 발생하는 Notification 이름은? (keyboard...)",
    answers: ["keyboardWillShowNotification", "UIResponder.keyboardWillShowNotification"],
    hint: "keyboard + Will + Show + Notification.",
  },
  {
    id: "st-13",
    chapter: "CH10",
    prompt: "NotificationCenter에서 옵저버를 해제하는 메서드 이름은?",
    answers: ["removeObserver"],
    hint: "addObserver의 반대.",
  },
  {
    id: "st-14",
    chapter: "CH10",
    prompt: "코드로 다른 화면 전이를 실행할 때 호출하는 메서드 이름은? (performS...)",
    answers: ["performSegue", "performSegue(withIdentifier:sender:)"],
    hint: "perform + Segue.",
  },
  {
    id: "st-15",
    chapter: "CH10",
    prompt: "Segue 직전 목적지 뷰컨트롤러에 값을 넘기기 위해 오버라이드하는 메서드 이름은?",
    answers: ["prepare", "prepare(for:sender:)"],
    hint: "prepare(for:sender:).",
  },

  // ===== CH11 Firebase =====
  {
    id: "st-16",
    chapter: "CH11",
    prompt: "앱 시작 시 Firebase를 초기화/구성하는 메서드는? (FirebaseApp.____)",
    answers: ["configure", "configure()"],
    hint: "영어로 '구성하다'.",
  },
  {
    id: "st-17",
    chapter: "CH11",
    prompt: "Firestore 문서에 딕셔너리 데이터를 쓰는 메서드 이름은?",
    answers: ["setData"],
    hint: "set + Data.",
  },
  {
    id: "st-18",
    chapter: "CH11",
    prompt: "Firestore 컬렉션의 실시간 변경을 감지하는 리스너를 등록하는 메서드 이름은?",
    answers: ["addSnapshotListener"],
    hint: "add + Snapshot + Listener.",
  },
  {
    id: "st-19",
    chapter: "CH11",
    prompt: "Firebase Storage에 이미지 데이터를 업로드하는 메서드 이름은?",
    answers: ["putData"],
    hint: "put + Data.",
  },
  {
    id: "st-20",
    chapter: "CH11",
    prompt: "Firebase Storage에서 데이터를 내려받는 메서드 이름은?",
    answers: ["getData"],
    hint: "putData의 반대.",
  },
  {
    id: "st-21",
    chapter: "CH11",
    prompt: "UIImage를 JPEG 바이너리로 변환하는 메서드 이름은?",
    answers: ["jpegData", "jpegData(compressionQuality:)"],
    hint: "jpeg + Data.",
  },
  {
    id: "st-22",
    chapter: "CH11",
    prompt: "이미지와 도시 데이터를 같이 저장할 때, 먼저 업로드하는 것은? (이미지 / 데이터)",
    answers: ["이미지", "image"],
    hint: "업로드 완료 후 completion 안에서 데이터를 저장.",
  },

  // ===== CH12~CH14 SwiftUI / SwiftUI Firebase =====
  {
    id: "st-23",
    chapter: "CH12",
    prompt: "@main 구조체가 채택하는 SwiftUI 앱 진입점 프로토콜 이름은?",
    answers: ["App"],
    hint: "body가 some Scene인 것.",
  },
  {
    id: "st-24",
    chapter: "CH13",
    prompt: "값이 바뀌면 뷰를 다시 그리게 하는 SwiftUI 프로퍼티 래퍼는? (@____)",
    answers: ["State", "@State"],
    hint: "뷰가 소유하는 가변 상태.",
  },
  {
    id: "st-25",
    chapter: "CH13",
    prompt: "하위 뷰가 상위 뷰의 값을 직접 수정하게 하는 SwiftUI 프로퍼티 래퍼는? (@____)",
    answers: ["Binding", "@Binding"],
    hint: "@State와 짝.",
  },
  {
    id: "st-26",
    chapter: "CH13",
    prompt: "상태 변수를 바인딩으로 전달할 때 변수 앞에 붙이는 기호는?",
    answers: ["$", "달러"],
    hint: "TextField(text: $변수).",
  },
  {
    id: "st-27",
    chapter: "CH13",
    prompt: "특정 값이 바뀔 때 클로저를 실행하는 SwiftUI 수정자 이름은?",
    answers: ["onChange", ".onChange"],
    hint: "on + Change.",
  },
  {
    id: "st-28",
    chapter: "CH13",
    prompt: "List의 ForEach에서 스와이프 삭제를 처리하는 수정자 이름은?",
    answers: ["onDelete", ".onDelete"],
    hint: "on + Delete.",
  },
  {
    id: "st-29",
    chapter: "CH13",
    prompt: "Bool 값을 반대로 뒤집는 메서드 이름은?",
    answers: ["toggle", "toggle()"],
    hint: "스위치를 켰다 껐다.",
  },
  {
    id: "st-30",
    chapter: "CH13",
    prompt: "탭하면 모달 화면을 띄우는, isPresented를 받는 SwiftUI 수정자 이름은?",
    answers: ["sheet", ".sheet"],
    hint: "isPresented: $toggle 형태로 사용.",
  },
  {
    id: "st-31",
    chapter: "CH14",
    prompt: "비동기 작업이 끝난 뒤 함수 밖에서 나중에 호출되는 클로저에 붙이는 키워드는?",
    answers: ["@escaping", "escaping"],
    hint: "@로 시작.",
  },
  {
    id: "st-32",
    chapter: "CH14",
    prompt: "DbAction enum에서 '삭제' 케이스 (PPT 오타 그대로) 철자는?",
    answers: ["detete"],
    hint: "delete가 아니라 PPT 오타 그대로.",
  },
];

export const totalShortTextCount = shortTextQuestions.length;
