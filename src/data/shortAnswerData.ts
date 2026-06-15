import type { ShortAnswerQuestion } from "../types";

export const shortAnswerQuestions: ShortAnswerQuestion[] = [
  // ===== A. CH09 TableView / CollectionView =====
  {
    id: "sa-01",
    chapter: "CH09",
    section: "A",
    title: "TableView의 DataSource 등록",
    source: "CH09 슬라이드 10~11",
    codeWithBlanks: `override func viewDidLoad() {
    super.viewDidLoad()
    cityTableView.__________ = self
    cityTableView.__________ = self
}`,
    answers: ["dataSource", "delegate"],
    hint: "하나는 '몇 개/어떤 셀'을 공급하는 역할, 다른 하나는 '선택/높이/삭제' 같은 동작을 위임받는 역할입니다.",
  },
  {
    id: "sa-02",
    chapter: "CH09",
    section: "A",
    title: "TableView 행 개수 반환",
    source: "CH09 슬라이드 14",
    codeWithBlanks: `func tableView(_ tableView: UITableView, numberOfRowsInSection section: Int) -> Int {
    return __________.count
}`,
    answers: ["cities"],
    hint: "화면에 표시할 도시들을 담은 배열 이름입니다. .count로 행 개수를 셉니다.",
  },
  {
    id: "sa-03",
    chapter: "CH09",
    section: "A",
    title: "TableView 선택 행 설명 출력",
    source: "CH09 슬라이드 14",
    codeWithBlanks: `func tableView(_ tableView: UITableView, didSelectRowAt indexPath: IndexPath) {
    descriptionLabel.text = cities[__________.row].description
}`,
    answers: ["indexPath"],
    hint: "선택된 위치(섹션/행)를 담아 파라미터로 넘어온 값입니다. .row로 행 번호를 꺼냅니다.",
  },
  {
    id: "sa-04",
    chapter: "CH09",
    section: "A",
    title: "재사용 셀 등록",
    source: "CH09 슬라이드 17",
    codeWithBlanks: `override func viewDidLoad() {
    super.viewDidLoad()
    cityTableView.__________(UITableViewCell.self, forCellReuseIdentifier: "jmlee")
}`,
    answers: ["register"],
    hint: "재사용 셀을 식별자와 함께 '등록'하는 메서드입니다. 영어로 '등록하다'.",
  },
  {
    id: "sa-05",
    chapter: "CH09",
    section: "A",
    title: "재사용 셀 가져오기",
    source: "CH09 슬라이드 17",
    codeWithBlanks: `let cell = tableView.____________________(withIdentifier: "jmlee") as! UITableViewCell`,
    answers: ["dequeueReusableCell"],
    hint: "등록해 둔 재사용 큐에서 셀을 '꺼내오는' 메서드입니다. dequeue + Reusable + Cell.",
  },
  {
    id: "sa-06",
    chapter: "CH09",
    section: "A",
    title: "재사용 셀 클리닝",
    source: "CH09 슬라이드 19",
    codeWithBlanks: `for view in cell.contentView.__________ {
    view.__________________()
}`,
    answers: ["subviews", "removeFromSuperview"],
    hint: "첫 빈칸은 contentView가 가진 '자식 뷰들' 컬렉션, 둘째 빈칸은 그 뷰를 부모에서 떼어내는 메서드입니다.",
  },
  {
    id: "sa-07",
    chapter: "CH09",
    section: "A",
    title: "첫 번째 row 자동 선택",
    source: "CH09 슬라이드 16",
    codeWithBlanks: `cityTableView.selectRow(
    at: IndexPath(row: 0, section: 0),
    animated: true,
    scrollPosition: .top
)
descriptionLabel.text = cities[0].__________`,
    answers: ["description"],
    hint: "City 객체에서 설명 텍스트를 담는 프로퍼티입니다. descriptionLabel에 들어갈 값.",
  },
  {
    id: "sa-08",
    chapter: "CH09",
    section: "A",
    title: "Edit / Done 버튼으로 편집 모드 전환",
    source: "CH09 슬라이드 28",
    codeWithBlanks: `@IBAction func editingTableViewRow(_ sender: UIBarButtonItem) {
    if cityTableView.__________ == true {
        sender.title = "Edit"
        cityTableView.__________ = false
    } else {
        sender.title = "Done"
        cityTableView.__________ = true
    }
}`,
    answers: ["isEditing", "isEditing", "isEditing"],
    hint: "세 칸 모두 같은 단어입니다. 테이블뷰가 현재 '편집 모드인지'를 나타내는 Bool 프로퍼티.",
  },
  {
    id: "sa-09",
    chapter: "CH09",
    section: "A",
    title: "TableView row 삭제",
    source: "CH09 슬라이드 29",
    codeWithBlanks: `func tableView(_ tableView: UITableView,
               commit editingStyle: UITableViewCell.EditingStyle,
               forRowAt indexPath: IndexPath) {
    if editingStyle == .__________ {
        cities.remove(at: indexPath.row)
        tableView.__________()
    }
}`,
    answers: ["delete", "reloadData"],
    hint: "첫 빈칸은 editingStyle이 '삭제'인지 비교(.delete), 둘째 빈칸은 데이터를 다시 그리는 메서드입니다.",
  },
  {
    id: "sa-10",
    chapter: "CH09",
    section: "A",
    title: "TableView row 이동",
    source: "CH09 슬라이드 29",
    codeWithBlanks: `func tableView(_ tableView: UITableView,
               moveRowAt sourceIndexPath: IndexPath,
               to destinationIndexPath: IndexPath) {
    let city = cities.remove(at: sourceIndexPath.row)
    cities.__________(city, at: destinationIndexPath.row)
    tableView.reloadData()
}`,
    answers: ["insert"],
    hint: "remove로 빼낸 city를 목적지 위치에 '끼워넣는' 배열 메서드입니다. remove의 반대.",
  },
  {
    id: "sa-11",
    chapter: "CH09",
    section: "A",
    title: "CollectionView 셀 재사용",
    source: "CH09 슬라이드 35~36",
    codeWithBlanks: `let cell = collectionView.____________________(
    withReuseIdentifier: "jmlee",
    for: indexPath
)`,
    answers: ["dequeueReusableCell"],
    hint: "테이블뷰와 동일하게 재사용 큐에서 셀을 꺼내옵니다. dequeue + Reusable + Cell.",
  },
  {
    id: "sa-12",
    chapter: "CH09",
    section: "A",
    title: "CollectionView 아이템 개수",
    source: "CH09 슬라이드 45",
    codeWithBlanks: `func collectionView(_ collectionView: UICollectionView,
                    numberOfItemsInSection section: Int) -> Int {
    return __________.count
}`,
    answers: ["actresses"],
    hint: "CollectionView 예제의 데이터 배열 이름입니다. 여배우들(복수형).",
  },
  {
    id: "sa-13",
    chapter: "CH09",
    section: "A",
    title: "CollectionView 셀 크기 프로토콜",
    source: "CH09 슬라이드 42, 47",
    codeWithBlanks: `extension CollectionViewController: UICollectionViewDelegate, ______________________________ {`,
    answers: ["UICollectionViewDelegateFlowLayout"],
    hint: "sizeForItemAt(셀 크기)을 구현하려면 채택해야 하는 프로토콜입니다. Delegate + FlowLayout.",
  },

  // ===== B. CH10 Master-Detail / Camera / Keyboard / Segue =====
  {
    id: "sa-14",
    chapter: "CH10",
    section: "B",
    title: "UIImageView 탭 제스처 등록",
    source: "CH10 슬라이드 6",
    codeWithBlanks: `let imageTapGesture = UITapGestureRecognizer(target: self, action: #selector(______________))
cityImageView.____________________(imageTapGesture)`,
    answers: ["capturePicture", "addGestureRecognizer"],
    hint: "첫 빈칸은 탭했을 때 호출될 @objc 함수 이름(사진 캡처), 둘째 빈칸은 뷰에 제스처를 붙이는 메서드입니다.",
  },
  {
    id: "sa-15",
    chapter: "CH10",
    section: "B",
    title: "UIImagePickerController 생성과 전이",
    source: "CH10 슬라이드 8",
    codeWithBlanks: `@objc func capturePicture(sender: UITapGestureRecognizer) {
    let imagePickerController = UIImagePickerController()
    imagePickerController.________ = self

    if UIImagePickerController.isSourceTypeAvailable(.camera) {
        imagePickerController.sourceType = .________
    } else {
        imagePickerController.sourceType = .________________
    }

    present(imagePickerController, animated: true, completion: nil)
}`,
    answers: ["delegate", "camera", "savedPhotosAlbum"],
    hint: "1번: 결과를 받을 대리자 지정. 2번: 카메라 사용 가능할 때의 소스(.camera). 3번: 카메라가 없을 때 저장된 앨범(saved + Photos + Album).",
  },
  {
    id: "sa-16",
    chapter: "CH10",
    section: "B",
    title: "선택한 사진을 UIImageView에 넣기",
    source: "CH10 슬라이드 9",
    codeWithBlanks: `func imagePickerController(_ picker: UIImagePickerController,
                           didFinishPickingMediaWithInfo info: [UIImagePickerController.InfoKey : Any]) {
    let image = info[UIImagePickerController.InfoKey.____________] as! UIImage
    cityImageView.image = image
    picker.__________(animated: true, completion: nil)
}`,
    answers: ["originalImage", "dismiss"],
    hint: "첫 빈칸은 info에서 원본 이미지를 꺼내는 키(original + Image), 둘째 빈칸은 picker 화면을 닫는 메서드입니다.",
  },
  {
    id: "sa-17",
    chapter: "CH10",
    section: "B",
    title: "키보드 show/hide Notification 등록",
    source: "CH10 슬라이드 23",
    codeWithBlanks: `NotificationCenter.default.addObserver(
    forName: UIResponder.________________________,
    object: nil,
    queue: OperationQueue.main
) { notification in
    self.isShowKeyboard = true
}

NotificationCenter.default.addObserver(
    forName: UIResponder.________________________,
    object: nil,
    queue: OperationQueue.main
) { notification in
    self.isShowKeyboard = false
}`,
    answers: ["keyboardWillShowNotification", "keyboardWillHideNotification"],
    hint: "키보드가 '나타날 때'와 '사라질 때' 두 알림입니다. keyboardWill + Show/Hide + Notification.",
  },
  {
    id: "sa-18",
    chapter: "CH10",
    section: "B",
    title: "Notification 등록 해제",
    source: "CH10 슬라이드 24",
    codeWithBlanks: `override func viewDidDisappear(_ animated: Bool) {
    NotificationCenter.default.______________(self,
        name: UIResponder.keyboardWillShowNotification,
        object: nil)
}`,
    answers: ["removeObserver"],
    hint: "addObserver의 반대. 등록한 옵저버를 '제거'합니다. remove + Observer.",
  },
  {
    id: "sa-19",
    chapter: "CH10",
    section: "B",
    title: "UIPickerView DataSource / Delegate 등록",
    source: "CH10 슬라이드 26",
    codeWithBlanks: `func initCountryPickerView() {
    countryPickerView.__________ = self
    countryPickerView.__________ = self
}`,
    answers: ["dataSource", "delegate"],
    hint: "TableView와 동일한 패턴입니다. 데이터 공급 / 동작 위임 두 가지를 self로 지정합니다.",
  },
  {
    id: "sa-20",
    chapter: "CH10",
    section: "B",
    title: "UIPickerView 구성 요소와 row 개수",
    source: "CH10 슬라이드 26",
    codeWithBlanks: `func numberOfComponents(in pickerView: UIPickerView) -> Int {
    return ____
}

func pickerView(_ pickerView: UIPickerView,
                numberOfRowsInComponent component: Int) -> Int {
    return __________.count
}`,
    answers: ["1", "countries"],
    hint: "첫 빈칸은 컴포넌트(휠) 개수로 한 개니까 숫자, 둘째 빈칸은 나라 데이터 배열 이름(복수형)입니다.",
  },
  {
    id: "sa-21",
    chapter: "CH10",
    section: "B",
    title: "Segue로 Detail 화면 이동",
    source: "CH10 슬라이드 32, 44",
    codeWithBlanks: `performSegue(withIdentifier: "__________", sender: indexPath)`,
    answers: ["GotoDetail"],
    hint: "스토리보드에 지정한 segue 식별자 문자열입니다. 'Detail 화면으로 가라'는 의미(Goto + Detail).",
  },
  {
    id: "sa-22",
    chapter: "CH10",
    section: "B",
    title: "prepare에서 DetailViewController로 값 넘기기",
    source: "CH10 슬라이드 33, 39",
    codeWithBlanks: `override func prepare(for segue: UIStoryboardSegue, sender: Any?) {
    let cityDetailViewController = segue.destination as? CityDetailViewController
    cityDetailViewController?.________________________ = self

    if let indexPath = sender as? IndexPath {
        cityDetailViewController?.selectedCity = indexPath.row
    }
}`,
    answers: ["cityMasterViewController"],
    hint: "Detail이 Master를 역참조하도록 self를 넣어줄 프로퍼티입니다. city + Master + ViewController.",
  },
  {
    id: "sa-23",
    chapter: "CH10",
    section: "B",
    title: "저장 버튼에서 빈 이름 방지",
    source: "CH10 슬라이드 36",
    codeWithBlanks: `@IBAction func savingCity(_ sender: UIButton) {
    guard let name = cityNameTextField.text, name.__________ == false else { return }
}`,
    answers: ["isEmpty"],
    hint: "문자열이 '비어 있는지' 검사하는 Bool 프로퍼티입니다. is + Empty.",
  },

  // ===== C. CH11 Firebase =====
  {
    id: "sa-24",
    chapter: "CH11",
    section: "C",
    title: "Firebase 시작 연결",
    source: "CH11 슬라이드 19",
    codeWithBlanks: `import Firebase
import FirebaseFirestore
import FirebaseStorage

FirebaseApp.____________()`,
    answers: ["configure"],
    hint: "앱 시작 시 Firebase를 '설정/구성'하는 메서드입니다. 영어로 '구성하다'.",
  },
  {
    id: "sa-25",
    chapter: "CH11",
    section: "C",
    title: "Firestore에 데이터 쓰기",
    source: "CH11 슬라이드 19, 21",
    codeWithBlanks: `Firestore.firestore()
    .collection("test")
    .document("name")
    .__________(["name": "Jae Moon Lee"])`,
    answers: ["setData"],
    hint: "Firestore 문서에 딕셔너리 데이터를 '쓰는' 메서드입니다. set + Data.",
  },
  {
    id: "sa-26",
    chapter: "CH11",
    section: "C",
    title: "DbAction enum",
    source: "CH11 슬라이드 23",
    codeWithBlanks: `enum DbAction {
    case add, ________, modify
}`,
    answers: ["detete"],
    note: "PPT 코드에 'detete'로 오타가 있음. 시험에서는 PPT 기준으로 작성.",
    hint: "add, modify와 함께 쓰는 '삭제' 케이스. 단, PPT 오타 그대로 'delete'가 아니라 'detete'로 적어야 합니다.",
  },
  {
    id: "sa-27",
    chapter: "CH11",
    section: "C",
    title: "DbFirebase의 reference 선언",
    source: "CH11 슬라이드 25",
    codeWithBlanks: `var reference: CollectionReference = Firestore.firestore().collection("__________")`,
    answers: ["cities"],
    hint: "도시 데이터를 담는 Firestore 컬렉션 이름입니다. 도시들(복수형).",
  },
  {
    id: "sa-28",
    chapter: "CH11",
    section: "C",
    title: "Firestore 저장/삭제 함수",
    source: "CH11 슬라이드 26",
    codeWithBlanks: `func saveChange(key: String, object: [String: Any], action: DbAction) {
    if action == .detete {
        reference.document(key).__________()
        return
    }
    reference.document(key).__________(object)
}`,
    answers: ["delete", "setData"],
    hint: "삭제 분기에서는 문서를 지우는 메서드(delete), 그 외에는 데이터를 쓰는 메서드(setData)입니다. 여기서 메서드명은 정상 철자 delete.",
  },
  {
    id: "sa-29",
    chapter: "CH11",
    section: "C",
    title: "기존 쿼리 제거 후 SnapshotListener 등록",
    source: "CH11 슬라이드 26",
    codeWithBlanks: `func setQuery(from: Any, to: Any) {
    if let query = existQuery {
        query.__________()
    }
    let query = reference.whereField("id", isGreaterThanOrEqualTo: 0)
                         .whereField("id", isLessThanOrEqualTo: 10000)
    existQuery = query.____________________(onChangingData)
}`,
    answers: ["remove", "addSnapshotListener"],
    hint: "첫 빈칸은 기존 리스너를 떼는 메서드(remove), 둘째 빈칸은 실시간 변경을 감지하는 리스너 등록(add + Snapshot + Listener)입니다.",
  },
  {
    id: "sa-30",
    chapter: "CH11",
    section: "C",
    title: "Firestore 변경 타입을 DbAction으로 변환",
    source: "CH11 슬라이드 27",
    codeWithBlanks: `switch(documentChange.type) {
case .added: action = .____
case .modified: action = .________
case .removed: action = .________
}`,
    answers: ["add", "modify", "detete"],
    hint: "DbAction enum의 케이스로 매핑합니다. added→add, modified→modify, removed→(오타 그대로)detete.",
  },
  {
    id: "sa-31",
    chapter: "CH11",
    section: "C",
    title: "City → Dictionary 변환",
    source: "CH11 슬라이드 28, 50",
    codeWithBlanks: `static func toDict(city: City) -> [String: Any] {
    var dict = [String: Any]()
    dict["id"] = city.id
    dict["name"] = city.name
    dict["country"] = city.country
    dict["description"] = city.description
    dict["imageName"] = city.imageName
    dict["datetime"] = __________________________
    return dict
}`,
    answers: ["Date().timeIntervalSince1970"],
    hint: "현재 시각을 1970년 기준 경과 초(타임스탬프)로 변환합니다. Date() + .timeIntervalSince1970.",
  },
  {
    id: "sa-32",
    chapter: "CH11",
    section: "C",
    title: "Storage 업로드 핵심",
    source: "CH11 슬라이드 36, 46",
    codeWithBlanks: `guard let imageData = image.__________(compressionQuality: 1.0) else { return }
let reference = Storage.storage().reference().child("cities").child(imageName)
let metaData = StorageMetadata()
metaData.contentType = "____________"
reference.__________(imageData, metadata: metaData) { data, error in
    completion()
}`,
    answers: ["jpegData", "image/jpeg", "putData"],
    hint: "1번: UIImage를 JPEG 데이터로 변환(jpeg + Data). 2번: MIME 타입 'image/jpeg'. 3번: Storage에 데이터를 올리는 메서드(put + Data).",
  },
  {
    id: "sa-33",
    chapter: "CH11",
    section: "C",
    title: "Storage 다운로드 핵심",
    source: "CH11 슬라이드 36",
    codeWithBlanks: `let reference = Storage.storage().reference().child("cities").child(imageName)
let megaByte = Int64(10 * 1024 * 1024)
reference.__________(maxSize: megaByte) { data, error in
    completion(data != nil ? UIImage(data: data!) : nil)
}`,
    answers: ["getData"],
    hint: "putData의 반대. Storage에서 데이터를 '받아오는' 메서드입니다. get + Data.",
  },
  {
    id: "sa-34",
    chapter: "CH11",
    section: "C",
    title: "이미지 먼저 업로드 후 Firestore 저장",
    source: "CH11 슬라이드 46~47",
    codeWithBlanks: `if let image = image {
    cityMasterViewController.dbFirebase?.uploadImage(imageName: city.imageName, image: image) {
        self.cityMasterViewController.dbFirebase?.__________(
            key: String(id),
            object: City.toDict(city: city),
            action: operation
        )
    }
} else {
    self.cityMasterViewController.dbFirebase?.__________(
        key: String(id),
        object: City.toDict(city: city),
        action: operation
    )
}`,
    answers: ["saveChange", "saveChange"],
    hint: "두 칸 모두 같은 함수입니다. Firestore에 변경 사항을 저장하는 함수(save + Change). 이미지 업로드 completion 안과 else 양쪽에서 호출.",
  },

  // ===== D. CH12~CH14 SwiftUI / SwiftUI Firebase =====
  {
    id: "sa-35",
    chapter: "CH12",
    section: "D",
    title: "SwiftUI 앱 시작 구조",
    source: "CH12 슬라이드 6, CH14 슬라이드 7",
    codeWithBlanks: `@main
struct HelloSwiftUIApp: ____ {
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}`,
    answers: ["App"],
    hint: "@main 구조체가 채택하는 SwiftUI 진입점 프로토콜입니다. body가 some Scene인 것.",
  },
  {
    id: "sa-36",
    chapter: "CH13",
    section: "D",
    title: "@State와 TextField 바인딩",
    source: "CH13 슬라이드 4",
    codeWithBlanks: `struct StateView: View {
    @State var userInput = ""
    var body: some View {
        VStack {
            Text(userInput)
            TextField("입력", text: ____________)
        }
    }
}`,
    answers: ["$userInput"],
    hint: "TextField는 양방향 바인딩이 필요합니다. @State 변수 앞에 $를 붙여 전달.",
  },
  {
    id: "sa-37",
    chapter: "CH13",
    section: "D",
    title: "하위 뷰의 @Binding 선언",
    source: "CH13 슬라이드 8",
    codeWithBlanks: `struct MyTextField: View {
    @________ var inputData: String
    var body: some View {
        TextField("", text: $inputData)
    }
}`,
    answers: ["Binding"],
    hint: "하위 뷰가 상위 뷰의 값을 직접 수정할 수 있게 하는 프로퍼티 래퍼입니다. @State와 짝.",
  },
  {
    id: "sa-38",
    chapter: "CH13",
    section: "D",
    title: "상위 뷰에서 Binding 전달",
    source: "CH13 슬라이드 8",
    codeWithBlanks: `struct BindingView: View {
    @State var userInput = ""
    var body: some View {
        MyTextField(inputData: ____________)
    }
}`,
    answers: ["$userInput"],
    hint: "@Binding 파라미터에는 $를 붙인 상태 변수를 전달합니다.",
  },
  {
    id: "sa-39",
    chapter: "CH13",
    section: "D",
    title: "SwiftUI TextField 값 변경 감지",
    source: "CH13 슬라이드 9",
    codeWithBlanks: `TextField("value", text: $fahrenheitStr)
    .keyboardType(.decimalPad)
    .__________(of: fahrenheitStr, {
        if let fvalue = Double(fahrenheitStr) {
            let cvalue = (5.0 / 9.0) * (fvalue - 32.0)
            celsiusStr = String(format: "%4.2f", cvalue)
        }
    })`,
    answers: ["onChange"],
    hint: "특정 값이 '바뀔 때' 클로저를 실행하는 SwiftUI 수정자입니다. on + Change.",
  },
  {
    id: "sa-40",
    chapter: "CH13",
    section: "D",
    title: "Picker 선택값 Binding",
    source: "CH13 슬라이드 14, 17",
    codeWithBlanks: `@Binding var cityName: String
@State var selectedCity = 0

Picker("도시선택", selection: ____________) {
    ForEach(0..<cities.count, id: \\.self) { i in
        Text(cities[i].name)
    }
}`,
    answers: ["$selectedCity"],
    hint: "Picker의 selection에는 양방향 바인딩이 필요합니다. @State selectedCity 앞에 $.",
  },
  {
    id: "sa-41",
    chapter: "CH13",
    section: "D",
    title: "Picker 변경 시 상위 뷰로 도시 이름 전달",
    source: "CH13 슬라이드 14, 17",
    codeWithBlanks: `.onChange(of: selectedCity, { oldValue, newValue in
    cityName = cities[____________].name
})`,
    answers: ["selectedCity"],
    hint: "배열 인덱스로 쓸 현재 선택된 인덱스 변수입니다. 여기선 $ 없이 값 그대로 사용.",
  },
  {
    id: "sa-42",
    chapter: "CH13",
    section: "D",
    title: "TabView에서 Binding / 일반값 전달 구분",
    source: "CH13 슬라이드 16",
    codeWithBlanks: `@State var selectedCity: String = ""

TabView {
    CityPickerView(cityName: ____________)
    CityMapView(cityName: ____________)
}`,
    answers: ["$selectedCity", "selectedCity"],
    hint: "Picker 뷰는 값을 '수정'하므로 바인딩($붙임), Map 뷰는 값을 '읽기만' 하므로 값 그대로($없음).",
  },
  {
    id: "sa-43",
    chapter: "CH13",
    section: "D",
    title: "List + ForEach Binding",
    source: "CH13 슬라이드 25, 27~30",
    codeWithBlanks: `@State var cities: [City] = load("cityData.json")

List {
    ForEach(__________, id: \\.self) { $city in
        Text(city.name)
    }
}`,
    answers: ["$cities"],
    hint: "클로저가 { $city in } 형태로 바인딩을 받으므로, ForEach에도 바인딩 배열을 넘깁니다. @State cities 앞에 $.",
  },
  {
    id: "sa-44",
    chapter: "CH13",
    section: "D",
    title: "SwiftUI 삭제 처리",
    source: "CH13 슬라이드 29~30",
    codeWithBlanks: `ForEach($cities, id: \\.self) { $city in
    Text(city.name)
}
.__________(perform: deleteCity)

func deleteCity(indexSet: IndexSet) {
    cities.remove(__________: indexSet)
}`,
    answers: ["onDelete", "atOffsets"],
    hint: "첫 빈칸은 스와이프 삭제 수정자(on + Delete), 둘째 빈칸은 IndexSet으로 여러 개를 지우는 라벨(at + Offsets).",
  },
  {
    id: "sa-45",
    chapter: "CH13",
    section: "D",
    title: "NavigationLink로 Detail 이동",
    source: "CH13 슬라이드 35, 39",
    codeWithBlanks: `NavigationLink(destination: CityDetailView(city: ____________)) {
    HStack {
        Text(city.name)
    }
}`,
    answers: ["$city"],
    hint: "Detail 뷰가 도시를 수정할 수 있도록 바인딩으로 전달합니다. ForEach의 $city를 그대로.",
  },
  {
    id: "sa-46",
    chapter: "CH13",
    section: "D",
    title: "SwiftUI 이미지 선택 sheet",
    source: "CH13 슬라이드 41~42",
    codeWithBlanks: `@State var image = UIImage()
@State var toggle = false

Image(uiImage: image)
    .onTapGesture { toggle.__________() }
    .sheet(isPresented: ____________) {
        ImagePickerView(sourceType: .photoLibrary) { image in
            self.image = image
        }
    }`,
    answers: ["toggle", "$toggle"],
    hint: "첫 빈칸은 Bool 값을 뒤집는 메서드(toggle()), 둘째 빈칸은 sheet의 isPresented에 줄 바인딩($toggle)입니다.",
  },
  {
    id: "sa-47",
    chapter: "CH14",
    section: "D",
    title: "SwiftUI Firebase 앱 시작 init",
    source: "CH14 슬라이드 7",
    codeWithBlanks: `@main
struct MasterDetailFirebaseApp: App {
    init() {
        FirebaseApp.____________()
    }

    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}`,
    answers: ["configure"],
    hint: "SwiftUI에서는 init() 안에서 Firebase를 구성합니다. UIKit과 동일한 메서드(configure).",
  },
  {
    id: "sa-48",
    chapter: "CH14",
    section: "D",
    title: "SwiftUI Firebase 이미지 업로드 static 함수",
    source: "CH14 슬라이드 10",
    codeWithBlanks: `static func uploadImage(imageName: String,
                        image: UIImage?,
                        completion: @escaping (() -> Void)) {
    let reference = Storage.storage().reference().child("cities").child(imageName)
    guard let image = image else {
        reference.__________(completion: { _ in })
        return
    }
    guard let imageData = image.jpegData(compressionQuality: 1.0) else { return }
    let metaData = StorageMetadata()
    metaData.contentType = "image/jpeg"
    reference.putData(imageData, metadata: metaData) { data, error in
        ____________()
    }
}`,
    answers: ["delete", "completion"],
    hint: "첫 빈칸: 이미지가 nil이면 기존 파일을 지움(delete). 둘째 빈칸: 업로드 후 호출할 완료 클로저(completion()).",
  },
  {
    id: "sa-49",
    chapter: "CH14",
    section: "D",
    title: "CityMasterView에서 dbFirebase 한 번만 생성",
    source: "CH14 슬라이드 13, 16, 23",
    codeWithBlanks: `@State var dbFirebase: DbFirebase?

.onAppear() {
    if dbFirebase == ____ {
        dbFirebase = DbFirebase(parentNotification: manageDatabase)
        dbFirebase?.__________(from: 1, to: 10000)
    }
}`,
    answers: ["nil", "setQuery"],
    hint: "첫 빈칸: 아직 생성 전인지 검사하는 값(nil). 둘째 빈칸: 범위 쿼리를 거는 함수(set + Query).",
  },
  {
    id: "sa-50",
    chapter: "CH14",
    section: "D",
    title: "SwiftUI Firebase 신규 도시 삽입 순서",
    source: "CH14 슬라이드 15",
    codeWithBlanks: `func insertCity(dbFirebase: DbFirebase?, city: City) {
    ImagePool.putImage(name: city.imageName, image: image)

    DbFirebase.__________(imageName: city.imageName, image: image) {
        dbFirebase?.__________(
            key: String(city.id),
            object: City.toDict(city: city),
            action: .add
        )
    }
}`,
    answers: ["uploadImage", "saveChange"],
    hint: "순서가 핵심: 먼저 이미지 업로드(upload + Image), 그 completion 안에서 데이터 저장(save + Change).",
  },
  {
    id: "sa-51",
    chapter: "CH14",
    section: "D",
    title: "SwiftUI Firebase 수정 저장 순서",
    source: "CH14 슬라이드 20",
    codeWithBlanks: `func modifyCity(dbFirebase: DbFirebase?, city: City) {
    ImagePool.putImage(name: city.imageName, image: image)
    if city.id >= 1011 {
        DbFirebase.uploadImage(imageName: city.imageName, image: image) {
            dbFirebase?.saveChange(
                key: String(city.id),
                object: City.toDict(city: city),
                action: .__________
            )
        }
    }
}`,
    answers: ["modify"],
    hint: "수정 작업이므로 DbAction 케이스 중 '변경'에 해당. modify (이건 오타 없는 정상 철자).",
  },
  {
    id: "sa-52",
    chapter: "CH14",
    section: "D",
    title: "SwiftUI Firebase 삭제",
    source: "CH14 슬라이드 30",
    codeWithBlanks: `func deleteCity(dbFirebase: DbFirebase?, index: Int?) {
    guard let index = index else { return }
    let city = cities[index]

    if city.id < 1011 {
        cities.remove(at: index)
        return
    }
    dbFirebase?.saveChange(
        key: String(city.id),
        object: City.toDict(city: city),
        action: .__________
    )
}`,
    answers: ["detete"],
    hint: "삭제 작업이므로 DbAction의 삭제 케이스. 단, PPT 오타 그대로 detete로 적어야 합니다.",
  },

  // ===== E. 기반 코드 =====
  {
    id: "sa-53",
    chapter: "CH02",
    section: "E",
    title: "Optional Binding",
    source: "CH02 Swift+ Optional",
    codeWithBlanks: `if let value = Int("123") {
    print(__________)
}`,
    answers: ["value"],
    hint: "옵셔널 바인딩으로 언래핑한 그 상수 이름을 그대로 출력합니다.",
  },
  {
    id: "sa-54",
    chapter: "CH05",
    section: "E",
    title: "UIControl addTarget",
    source: "CH05 프로그래밍 View",
    codeWithBlanks: `textField.addTarget(self,
                    action: #selector(startEditing),
                    for: .________________)`,
    answers: ["editingDidBegin"],
    hint: "텍스트필드 '편집이 시작될 때'의 컨트롤 이벤트입니다. editing + Did + Begin.",
  },
  {
    id: "sa-55",
    chapter: "CH07",
    section: "E",
    title: "URLSession dataTask",
    source: "CH07 Thread & WebService",
    codeWithBlanks: `let session = URLSession(configuration: .default)
let request = URLRequest(url: url!)
let dataTask = session.__________(with: request) { data, response, error in
    // completion handler
}
dataTask.__________()`,
    answers: ["dataTask", "resume"],
    hint: "첫 빈칸: 세션에서 데이터 통신 작업을 만드는 메서드(data + Task). 둘째 빈칸: 만든 작업을 시작하는 메서드(resume).",
  },
  {
    id: "sa-56",
    chapter: "CH07",
    section: "E",
    title: "Completion은 @escaping",
    source: "CH07 Thread & WebService, CH11/CH14 Firebase 이미지 다운로드",
    codeWithBlanks: `func downloadImage(imageName: String,
                   completion: __________ (UIImage?) -> Void) {
}`,
    answers: ["@escaping"],
    hint: "비동기 작업이 끝난 뒤 함수 밖에서 나중에 호출되는 클로저에 붙이는 키워드입니다. @로 시작.",
  },
];

export const totalShortAnswerCount = shortAnswerQuestions.length;

export const sectionLabels: Record<string, string> = {
  A: "CH09 TableView / CollectionView",
  B: "CH10 Master-Detail / Camera / Keyboard / Segue",
  C: "CH11 Firebase",
  D: "CH12~CH14 SwiftUI / SwiftUI Firebase",
  E: "기반 코드",
};
