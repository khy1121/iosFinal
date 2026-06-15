import type { ReviewMcQuestion, ReviewPickQuestion } from "../types";

// =============================================================
// 후기 기반 실전 문제은행
// 시험 후기를 바탕으로 재구성한 코드 위주 문제 모음.
//  - 객관식(4지선다): 개념(concept) + 코딩(coding)
//  - 단답형 "보기 중 고르기"(pick): 공용 키워드 풀에서 보기를 추출
// =============================================================

// -------------------------------------------------------------
// 공용 키워드 풀 — pick 문제의 보기(distractor)를 여기서 추출한다.
// 정답 키워드들도 대부분 여기 포함되어 있어, 매 시도마다 보기가 달라진다.
// -------------------------------------------------------------
export const reviewKeywordPool: string[] = [
  // TableView / CollectionView
  "dequeueReusableCell",
  "cellForRowAt",
  "numberOfRowsInSection",
  "numberOfSections",
  "didSelectRowAt",
  "heightForRowAt",
  "register",
  "reloadData",
  "removeFromSuperview",
  "indexPath.row",
  "indexPath.section",
  "UITableViewDataSource",
  "UITableViewDelegate",
  "UICollectionViewDataSource",
  "UICollectionViewDelegateFlowLayout",
  "sizeForItemAt",
  "cellForItemAt",
  "numberOfItemsInSection",
  "isEditing",
  "commit editingStyle",
  // ImagePicker / Camera
  "UIImagePickerController",
  "sourceType",
  "didFinishPickingMediaWithInfo",
  "imagePickerControllerDidCancel",
  "dismiss",
  "present",
  "info[.originalImage]",
  "delegate",
  "allowsEditing",
  // NotificationCenter / Keyboard
  "NotificationCenter.default",
  "addObserver",
  "removeObserver",
  "post",
  "selector",
  "keyboardWillShow",
  "keyboardWillHide",
  "UIResponder.keyboardFrameEndUserInfoKey",
  // Segue / Navigation
  "prepare(for:sender:)",
  "performSegue",
  "segue.destination",
  "segue.identifier",
  "instantiateViewController",
  "pushViewController",
  "popViewController",
  "navigationController",
  // Firebase / Firestore / Storage
  "FirebaseApp.configure()",
  "Firestore.firestore()",
  "collection",
  "document",
  "setData",
  "updateData",
  "deleteDocument",
  "addSnapshotListener",
  "getDocuments",
  "querySnapshot",
  "Storage.storage()",
  "putData",
  "downloadURL",
  // SwiftUI
  "@State",
  "@Binding",
  "@ObservedObject",
  "@StateObject",
  "@EnvironmentObject",
  "@Published",
  "ObservableObject",
  "onChange",
  "onDelete",
  "onAppear",
  "NavigationStack",
  "NavigationLink",
  ".sheet",
  "ForEach",
  "List",
  "Toggle",
  "TextField",
];

// -------------------------------------------------------------
// 객관식 (4지선다)
// -------------------------------------------------------------
export const reviewMcQuestions: ReviewMcQuestion[] = [
  // ===== 개념 (concept) =====
  {
    id: "rmc-01",
    chapter: "CH09",
    category: "concept",
    prompt:
      "셀 재사용에서 reuse identifier(재사용 식별자)의 역할로 가장 옳은 것은?",
    options: [
      "같은 식별자를 가진 셀을 재사용 큐에 모아 두었다가 꺼내 쓰기 위한 키",
      "셀의 화면상 절대 위치를 지정하는 좌표값",
      "셀에 표시할 데이터의 정렬 순서를 정하는 우선순위",
      "테이블뷰의 배경색을 지정하는 색상 식별자",
    ],
    answer: 0,
    explanation:
      "identifier는 재사용 풀에서 같은 종류의 셀을 식별/재사용하기 위한 키다. dequeueReusableCell(withIdentifier:)에 같은 문자열을 넘겨 큐에서 셀을 꺼낸다.",
  },
  {
    id: "rmc-02",
    chapter: "CH12",
    category: "concept",
    prompt:
      "Firestore의 addSnapshotListener(onChangingData) 콜백 안에서 직접 UIKit UI를 변경하면 안 되는 이유로 가장 적절한 것은?",
    options: [
      "콜백이 메인 스레드 보장이 없어 UI 갱신은 메인 스레드에서 해야 안전하기 때문",
      "콜백 내부에서는 self에 접근할 수 없기 때문",
      "리스너는 한 번만 호출되어 UI를 갱신할 기회가 없기 때문",
      "UI 변경은 Firestore 보안 규칙에서 금지하기 때문",
    ],
    answer: 0,
    explanation:
      "데이터 콜백은 백그라운드에서 호출될 수 있어, UIKit UI 갱신은 DispatchQueue.main에서 수행해야 한다. SwiftUI는 @Published/상태로 처리하지만 UIKit은 메인 스레드 보장이 핵심이다.",
  },
  {
    id: "rmc-03",
    chapter: "CH09",
    category: "concept",
    prompt:
      "UITableViewDataSource와 UITableViewDelegate의 역할 구분으로 옳은 것은?",
    options: [
      "DataSource는 '무엇을 몇 개 보여줄지', Delegate는 '선택·높이 등 동작'을 담당",
      "DataSource는 화면 전환, Delegate는 데이터 저장을 담당",
      "둘 다 동일하며 어느 쪽을 써도 무방",
      "DataSource는 애니메이션, Delegate는 네트워크 통신을 담당",
    ],
    answer: 0,
    explanation:
      "DataSource는 행 개수/셀 구성 등 '데이터 공급', Delegate는 선택/높이/편집 등 '사용자 상호작용·레이아웃'을 위임받는다.",
  },
  {
    id: "rmc-04",
    chapter: "CH13",
    category: "concept",
    prompt:
      "SwiftUI에서 @State와 @Binding의 차이로 가장 옳은 것은?",
    options: [
      "@State는 뷰 소유의 원본 상태, @Binding은 그 상태에 대한 참조(양방향 연결)",
      "@State는 읽기 전용, @Binding은 쓰기 전용",
      "@State는 전역 상태, @Binding은 지역 상수",
      "둘 다 동일하며 이름만 다르다",
    ],
    answer: 0,
    explanation:
      "@State는 뷰가 소유하는 원본 값, @Binding은 그 값을 자식 뷰가 양방향으로 읽고 쓸 수 있도록 전달하는 참조다. 전달 시 $변수로 바인딩을 넘긴다.",
  },
  {
    id: "rmc-05",
    chapter: "CH11",
    category: "concept",
    prompt:
      "Segue로 화면 전환 시 prepare(for:sender:)를 사용하는 주된 목적은?",
    options: [
      "전환 직전 목적지 뷰컨트롤러에 데이터를 전달하기 위해",
      "세그웨이 애니메이션 속도를 지정하기 위해",
      "이전 화면을 메모리에서 해제하기 위해",
      "스토리보드 파일을 새로 로드하기 위해",
    ],
    answer: 0,
    explanation:
      "prepare(for:sender:)는 전환이 수행되기 직전에 호출되어, segue.destination으로 목적지 VC에 접근해 데이터를 전달하는 표준 지점이다.",
  },
  {
    id: "rmc-06",
    chapter: "CH10",
    category: "concept",
    prompt:
      "키보드가 올라올 때 입력 필드가 가려지지 않게 하려고 NotificationCenter를 사용하는 이유는?",
    options: [
      "키보드 표시/숨김 시점을 시스템 알림으로 받아 레이아웃을 조정하려고",
      "키보드 입력 문자를 가로채 암호화하려고",
      "키보드 언어를 강제로 변경하려고",
      "키보드의 색상 테마를 바꾸려고",
    ],
    answer: 0,
    explanation:
      "keyboardWillShow/keyboardWillHide 알림을 구독해 키보드 높이만큼 스크롤뷰 inset이나 뷰 위치를 조정한다.",
  },
  {
    id: "rmc-07",
    chapter: "CH09",
    category: "concept",
    prompt:
      "셀을 재사용할 때 이전 내용이 남는 문제를 피하려고 prepareForReuse 등에서 흔히 하는 처리는?",
    options: [
      "셀의 이미지/텍스트 등 동적 컨텐츠를 초기화(리셋)한다",
      "셀을 완전히 삭제하고 새로 만든다",
      "테이블뷰 전체를 reloadData 한다",
      "재사용 식별자를 매번 새로 생성한다",
    ],
    answer: 0,
    explanation:
      "재사용 셀은 이전 상태가 남으므로, 이미지/라벨 등 동적 내용을 초기화해야 한다. 새로 만들면 재사용의 이점이 사라진다.",
  },
  {
    id: "rmc-08",
    chapter: "CH12",
    category: "concept",
    prompt:
      "Firestore에서 collection().document().setData()와 updateData()의 차이로 옳은 것은?",
    options: [
      "setData는 문서를 통째로 쓰기(없으면 생성/덮어쓰기), updateData는 일부 필드만 갱신",
      "setData는 읽기, updateData는 삭제 전용",
      "둘 다 동일하게 동작한다",
      "setData는 로컬에만, updateData는 서버에만 반영된다",
    ],
    answer: 0,
    explanation:
      "setData는 문서 전체를 설정(merge 옵션 없으면 덮어씀), updateData는 지정한 필드만 부분 갱신한다. updateData는 문서가 없으면 실패한다.",
  },
  {
    id: "rmc-09",
    chapter: "CH13",
    category: "concept",
    prompt:
      "SwiftUI의 List에서 행을 스와이프 삭제하려면 사용하는 수정자는?",
    options: [
      ".onDelete(perform:)",
      ".onRemove(at:)",
      ".swipeDelete()",
      ".deleteRow()",
    ],
    answer: 0,
    explanation:
      "ForEach에 .onDelete(perform:)를 붙이면 스와이프-삭제 UI가 생기고, IndexSet을 받아 데이터에서 제거한다.",
  },
  {
    id: "rmc-10",
    chapter: "CH13",
    category: "concept",
    prompt:
      "@ObservedObject와 @StateObject의 차이로 가장 옳은 것은?",
    options: [
      "@StateObject는 뷰가 객체의 생명주기를 소유, @ObservedObject는 외부에서 주입된 객체를 관찰만 함",
      "@ObservedObject는 값 타입, @StateObject는 참조 타입 전용",
      "@StateObject는 읽기 전용이다",
      "둘 다 매 렌더링마다 객체를 새로 만든다",
    ],
    answer: 0,
    explanation:
      "@StateObject는 뷰가 ObservableObject를 한 번 생성·소유해 재생성을 막고, @ObservedObject는 외부에서 전달받은 객체를 관찰한다.",
  },
  {
    id: "rmc-11",
    chapter: "CH11",
    category: "concept",
    prompt: "스토리보드 없이 코드로 특정 VC를 가져올 때 사용하는 메서드는?",
    options: [
      "instantiateViewController(withIdentifier:)",
      "loadViewController(named:)",
      "createViewController(id:)",
      "viewController(forStoryboard:)",
    ],
    answer: 0,
    explanation:
      "UIStoryboard의 instantiateViewController(withIdentifier:)로 식별자에 해당하는 VC 인스턴스를 생성한다.",
  },
  {
    id: "rmc-12",
    chapter: "CH10",
    category: "concept",
    prompt: "UIImagePickerController로 사진을 고른 뒤 결과를 받는 델리게이트 메서드는?",
    options: [
      "imagePickerController(_:didFinishPickingMediaWithInfo:)",
      "imagePicker(_:didSelectImage:)",
      "pickerView(_:didSelectRow:)",
      "imagePickerDidPick(_:)",
    ],
    answer: 0,
    explanation:
      "선택 완료 시 didFinishPickingMediaWithInfo가 호출되며, info[.originalImage] 등으로 이미지를 꺼낸다.",
  },

  // ===== 코딩 (coding) — 코드 스니펫 보고 답 고르기 =====
  {
    id: "rmc-13",
    chapter: "CH09",
    category: "coding",
    prompt: "빈칸에 들어갈 메서드로 옳은 것은?",
    code: "let cell = tableView.________(\n  withIdentifier: \"Cell\",\n  for: indexPath\n)",
    options: [
      "dequeueReusableCell",
      "reuseCell",
      "makeCell",
      "createReusableCell",
    ],
    answer: 0,
    explanation:
      "재사용 큐에서 셀을 꺼낼 때는 dequeueReusableCell(withIdentifier:for:)를 사용한다.",
  },
  {
    id: "rmc-14",
    chapter: "CH09",
    category: "coding",
    prompt: "행 개수를 반환하는 DataSource 메서드 시그니처로 옳은 것은?",
    code: "func tableView(_ tableView: UITableView,\n  ________ section: Int) -> Int {\n  return items.count\n}",
    options: [
      "numberOfRowsInSection",
      "numberOfItemsInSection",
      "rowsInSection",
      "cellForRowAt",
    ],
    answer: 0,
    explanation:
      "테이블뷰는 numberOfRowsInSection으로 섹션별 행 수를 반환한다(컬렉션뷰는 numberOfItemsInSection).",
  },
  {
    id: "rmc-15",
    chapter: "CH12",
    category: "coding",
    prompt: "앱 시작 시 Firebase를 초기화하는 코드로 옳은 것은?",
    code: "// AppDelegate didFinishLaunching 내부\n________",
    options: [
      "FirebaseApp.configure()",
      "Firebase.start()",
      "FirebaseApp.initialize()",
      "Firestore.configure()",
    ],
    answer: 0,
    explanation:
      "Firebase는 FirebaseApp.configure()로 초기화한다. 보통 AppDelegate의 didFinishLaunchingWithOptions에서 호출한다.",
  },
  {
    id: "rmc-16",
    chapter: "CH12",
    category: "coding",
    prompt: "Firestore 문서에 데이터를 쓰는 코드로 옳은 것은?",
    code: "db.collection(\"users\")\n  .document(uid)\n  .________([\"name\": name])",
    options: ["setData", "putData", "insert", "writeData"],
    answer: 0,
    explanation:
      "문서에 데이터를 쓸 때는 setData([:])를 사용한다. 일부 필드만 갱신하려면 updateData를 쓴다.",
  },
  {
    id: "rmc-17",
    chapter: "CH13",
    category: "coding",
    prompt: "버튼 탭 시 값을 토글하는 SwiftUI 상태 선언으로 옳은 것은?",
    code: "________ private var isOn = false",
    options: ["@State", "@Binding", "@Published", "@Observed"],
    answer: 0,
    explanation:
      "뷰가 소유하는 단순 상태는 @State로 선언한다. @Binding은 부모로부터 전달받는 참조다.",
  },
  {
    id: "rmc-18",
    chapter: "CH13",
    category: "coding",
    prompt: "자식 뷰에 양방향 바인딩을 넘기는 호출로 옳은 것은?",
    code: "ChildView(text: ______name)",
    options: ["$", "&", "@", "*"],
    answer: 0,
    explanation:
      "바인딩을 전달할 때는 $변수(예: $name)를 사용한다. 자식은 @Binding으로 받는다.",
  },
  {
    id: "rmc-19",
    chapter: "CH13",
    category: "coding",
    prompt: "ForEach 행을 스와이프 삭제 가능하게 하는 코드로 옳은 것은?",
    code: "ForEach(items) { item in\n  Text(item.name)\n}\n.________ { idx in items.remove(atOffsets: idx) }",
    options: ["onDelete", "onRemove", "swipeToDelete", "onSwipe"],
    answer: 0,
    explanation:
      ".onDelete(perform:)는 IndexSet을 받아 삭제를 처리한다.",
  },
  {
    id: "rmc-20",
    chapter: "CH10",
    category: "coding",
    prompt: "키보드 표시 알림을 구독하는 코드의 빈칸으로 옳은 것은?",
    code: "NotificationCenter.default.________(\n  self, selector: #selector(keyboardWillShow),\n  name: UIResponder.keyboardWillShowNotification,\n  object: nil)",
    options: ["addObserver", "post", "removeObserver", "subscribe"],
    answer: 0,
    explanation:
      "알림 구독은 addObserver(_:selector:name:object:)로 등록한다.",
  },
  {
    id: "rmc-21",
    chapter: "CH11",
    category: "coding",
    prompt: "Segue 직전 목적지에 데이터를 넘기는 코드로 옳은 것은?",
    code: "override func prepare(for segue: UIStoryboardSegue, sender: Any?) {\n  let dest = segue.________ as! DetailVC\n  dest.item = selected\n}",
    options: ["destination", "source", "target", "next"],
    answer: 0,
    explanation:
      "segue.destination이 전환될 목적지 VC다. 여기에 데이터를 주입한다.",
  },
  {
    id: "rmc-22",
    chapter: "CH09",
    category: "coding",
    prompt: "셀 선택 이벤트를 받는 Delegate 메서드로 옳은 것은?",
    code: "func tableView(_ tableView: UITableView,\n  ________ indexPath: IndexPath) {\n  // 선택 처리\n}",
    options: ["didSelectRowAt", "didTapRowAt", "willSelectRow", "cellForRowAt"],
    answer: 0,
    explanation:
      "행 선택은 didSelectRowAt에서 처리한다. indexPath.row로 선택 행을 안다.",
  },
  {
    id: "rmc-23",
    chapter: "CH12",
    category: "coding",
    prompt: "실시간 변경을 구독하는 Firestore 코드의 빈칸으로 옳은 것은?",
    code: "db.collection(\"posts\").________ { snapshot, error in\n  // 변경 반영\n}",
    options: ["addSnapshotListener", "getDocuments", "onChange", "observe"],
    answer: 0,
    explanation:
      "addSnapshotListener는 컬렉션/문서의 실시간 변경을 콜백으로 받는다(1회 조회는 getDocuments).",
  },
  {
    id: "rmc-24",
    chapter: "CH10",
    category: "coding",
    prompt: "이미지 피커를 화면에 띄우는 코드로 옳은 것은?",
    code: "let picker = UIImagePickerController()\npicker.delegate = self\n________(picker, animated: true)",
    options: ["present", "show", "push", "open"],
    answer: 0,
    explanation:
      "모달로 띄울 때는 present(_:animated:)를 사용한다.",
  },
];

// -------------------------------------------------------------
// 단답형 "보기 중 고르기" (pick)
// -------------------------------------------------------------
export const reviewPickQuestions: ReviewPickQuestion[] = [
  {
    id: "rpk-01",
    chapter: "CH09",
    prompt: "재사용 큐에서 셀을 꺼낼 때 호출하는 메서드는?",
    answer: "dequeueReusableCell",
    explanation: "withIdentifier:for: 인자를 받아 재사용 셀을 반환한다.",
  },
  {
    id: "rpk-02",
    chapter: "CH09",
    prompt: "각 행에 표시할 셀을 구성·반환하는 DataSource 메서드는?",
    answer: "cellForRowAt",
    explanation: "indexPath별 셀을 만들어 반환한다.",
  },
  {
    id: "rpk-03",
    chapter: "CH09",
    prompt: "섹션의 행 개수를 반환하는 테이블뷰 DataSource 메서드는?",
    answer: "numberOfRowsInSection",
    explanation: "섹션별 행 수를 Int로 반환한다.",
  },
  {
    id: "rpk-04",
    chapter: "CH09",
    prompt: "행이 선택되었을 때 호출되는 Delegate 메서드는?",
    answer: "didSelectRowAt",
    explanation: "선택된 indexPath를 받아 후속 동작을 수행한다.",
  },
  {
    id: "rpk-05",
    chapter: "CH09",
    prompt: "데이터 변경 후 테이블 전체를 다시 그리는 메서드는?",
    answer: "reloadData",
    explanation: "테이블의 모든 셀을 갱신한다.",
  },
  {
    id: "rpk-06",
    chapter: "CH09",
    prompt: "셀을 식별자와 함께 테이블뷰에 등록하는 메서드는?",
    answer: "register",
    explanation: "register(_:forCellReuseIdentifier:)로 셀 클래스를 등록한다.",
  },
  {
    id: "rpk-07",
    chapter: "CH09",
    prompt: "컬렉션뷰에서 셀 크기를 지정하는 FlowLayout 메서드는?",
    answer: "sizeForItemAt",
    explanation: "UICollectionViewDelegateFlowLayout에서 CGSize를 반환한다.",
  },
  {
    id: "rpk-08",
    chapter: "CH09",
    prompt: "컬렉션뷰에서 항목(셀) 개수를 반환하는 메서드는?",
    answer: "numberOfItemsInSection",
    explanation: "섹션별 아이템 수를 반환한다.",
  },
  {
    id: "rpk-09",
    chapter: "CH12",
    prompt: "앱 시작 시 Firebase를 초기화하는 호출은?",
    answer: "FirebaseApp.configure()",
    code: "// AppDelegate\n________",
    explanation: "didFinishLaunching에서 호출한다.",
  },
  {
    id: "rpk-10",
    chapter: "CH12",
    prompt: "Firestore 인스턴스를 얻는 코드는?",
    answer: "Firestore.firestore()",
    explanation: "let db = Firestore.firestore() 형태로 사용한다.",
  },
  {
    id: "rpk-11",
    chapter: "CH12",
    prompt: "문서에 데이터를 통째로 쓰는(없으면 생성) 메서드는?",
    answer: "setData",
    explanation: "document().setData([:])로 문서를 설정한다.",
  },
  {
    id: "rpk-12",
    chapter: "CH12",
    prompt: "문서의 일부 필드만 갱신하는 메서드는?",
    answer: "updateData",
    explanation: "문서가 없으면 실패한다.",
  },
  {
    id: "rpk-13",
    chapter: "CH12",
    prompt: "컬렉션/문서의 실시간 변경을 구독하는 메서드는?",
    answer: "addSnapshotListener",
    explanation: "변경 시마다 콜백이 호출된다.",
  },
  {
    id: "rpk-14",
    chapter: "CH12",
    prompt: "컬렉션의 문서들을 1회 조회하는 메서드는?",
    answer: "getDocuments",
    explanation: "querySnapshot을 콜백으로 받는다.",
  },
  {
    id: "rpk-15",
    chapter: "CH12",
    prompt: "특정 컬렉션을 참조하는 메서드는?",
    answer: "collection",
    explanation: "db.collection(\"name\") 형태로 컬렉션을 참조한다.",
  },
  {
    id: "rpk-16",
    chapter: "CH12",
    prompt: "특정 문서를 참조하는 메서드는?",
    answer: "document",
    explanation: "collection().document(id)로 문서를 참조한다.",
  },
  {
    id: "rpk-17",
    chapter: "CH12",
    prompt: "Storage에 데이터를 업로드하는 메서드는?",
    answer: "putData",
    explanation: "ref.putData(data) 형태로 업로드한다.",
  },
  {
    id: "rpk-18",
    chapter: "CH13",
    prompt: "뷰가 소유하는 단순 상태를 선언하는 프로퍼티 래퍼는?",
    answer: "@State",
    code: "________ private var count = 0",
    explanation: "값이 바뀌면 뷰가 다시 그려진다.",
  },
  {
    id: "rpk-19",
    chapter: "CH13",
    prompt: "부모의 상태를 자식이 양방향으로 다루도록 받는 래퍼는?",
    answer: "@Binding",
    explanation: "전달 시 $변수로 바인딩을 넘긴다.",
  },
  {
    id: "rpk-20",
    chapter: "CH13",
    prompt: "외부에서 주입된 ObservableObject를 관찰하는 래퍼는?",
    answer: "@ObservedObject",
    explanation: "부모가 만든 모델을 자식이 관찰한다.",
  },
  {
    id: "rpk-21",
    chapter: "CH13",
    prompt: "뷰가 모델 객체를 생성·소유하게 하는 래퍼는?",
    answer: "@StateObject",
    explanation: "재렌더링 시 객체 재생성을 막는다.",
  },
  {
    id: "rpk-22",
    chapter: "CH13",
    prompt: "ObservableObject의 변경 알릴 프로퍼티에 붙이는 래퍼는?",
    answer: "@Published",
    explanation: "값 변경 시 구독 뷰가 갱신된다.",
  },
  {
    id: "rpk-23",
    chapter: "CH13",
    prompt: "ForEach 행을 스와이프 삭제하게 하는 수정자는?",
    answer: "onDelete",
    explanation: "IndexSet을 받아 삭제한다.",
  },
  {
    id: "rpk-24",
    chapter: "CH13",
    prompt: "특정 상태 변화에 반응해 동작을 실행하는 수정자는?",
    answer: "onChange",
    explanation: ".onChange(of:)로 값 변화를 감지한다.",
  },
  {
    id: "rpk-25",
    chapter: "CH13",
    prompt: "모달 시트를 띄우는 SwiftUI 수정자는?",
    answer: ".sheet",
    explanation: ".sheet(isPresented:)로 모달을 표시한다.",
  },
  {
    id: "rpk-26",
    chapter: "CH13",
    prompt: "뷰가 나타날 때 1회 동작을 수행하는 수정자는?",
    answer: "onAppear",
    explanation: ".onAppear { } 안에서 초기 로딩 등을 한다.",
  },
  {
    id: "rpk-27",
    chapter: "CH10",
    prompt: "사진/카메라 선택 화면을 제공하는 UIKit 클래스는?",
    answer: "UIImagePickerController",
    explanation: "sourceType으로 카메라/앨범을 지정한다.",
  },
  {
    id: "rpk-28",
    chapter: "CH10",
    prompt: "이미지 선택 완료 시 호출되는 델리게이트 메서드는?",
    answer: "didFinishPickingMediaWithInfo",
    explanation: "info[.originalImage]로 이미지를 꺼낸다.",
  },
  {
    id: "rpk-29",
    chapter: "CH10",
    prompt: "모달로 띄운 피커를 닫는 메서드는?",
    answer: "dismiss",
    explanation: "dismiss(animated:)로 닫는다.",
  },
  {
    id: "rpk-30",
    chapter: "CH10",
    prompt: "알림 구독을 등록하는 NotificationCenter 메서드는?",
    answer: "addObserver",
    explanation: "name/selector를 지정해 구독한다.",
  },
  {
    id: "rpk-31",
    chapter: "CH10",
    prompt: "더 이상 필요 없는 알림 구독을 해제하는 메서드는?",
    answer: "removeObserver",
    explanation: "deinit 등에서 호출해 누수를 막는다.",
  },
  {
    id: "rpk-32",
    chapter: "CH11",
    prompt: "Segue 직전 데이터를 넘길 때 오버라이드하는 메서드는?",
    answer: "prepare(for:sender:)",
    explanation: "segue.destination에 접근해 데이터를 주입한다.",
  },
  {
    id: "rpk-33",
    chapter: "CH11",
    prompt: "코드로 세그웨이를 직접 실행하는 메서드는?",
    answer: "performSegue",
    explanation: "performSegue(withIdentifier:sender:)를 호출한다.",
  },
  {
    id: "rpk-34",
    chapter: "CH11",
    prompt: "내비게이션 스택에 화면을 push하는 메서드는?",
    answer: "pushViewController",
    explanation: "navigationController?.pushViewController(vc, animated:)를 쓴다.",
  },
  {
    id: "rpk-35",
    chapter: "CH11",
    prompt: "식별자로 스토리보드의 VC를 생성하는 메서드는?",
    answer: "instantiateViewController",
    explanation: "withIdentifier:로 VC 인스턴스를 만든다.",
  },
];

// 메타 통계
export const reviewMcCount = reviewMcQuestions.length;
export const reviewPickCount = reviewPickQuestions.length;
export const reviewTotalCount = reviewMcCount + reviewPickCount;
