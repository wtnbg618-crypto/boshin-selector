const flowchart = {
    "Q1": {
        "question": "主な目的は何ですか？",
        "options": [
            {"text": "【防振】継続的に発生する振動を抑えたい", "next": "Q2"},
            {"text": "【緩衝】衝突時のエネルギー・衝撃を吸収したい", "result": "ゴムバッファー KJ, ストッパー KI/RI: 弾性体を利用したストッパー。高い衝撃緩和性で衝突時の衝撃を和らげ、騒音を防ぐ。大きな衝撃力を円滑に吸収・緩和。"},
            {"text": "【その他】ばねとしての利用や、クッション材を探している", "result": "クッションゴム・ゴムスプリング KK, ラバースプリング KR: KKは経済的で取り付け容易、防振・緩衝用または振動ばね用。KRはゴムとコイルばねの複合ばねで、柔らかいばね定数と大きなたわみ。"}
        ]
    },
    "Q2": {
        "question": "特殊な機能や、対応すべき環境・設置方法はありますか？",
        "options": [
            {"text": "地震対策（転倒・移動防止）が必要", "result": "耐震ストッパー付き防振ゴム SBシリーズ"},
            {"text": "天井から吊り下げて使用したい", "result": "吊形防振ゴム RF, KFシリーズ: 配管、ダクト、機械装置などを天井から吊り下げる際に使用。取り付け容易、軽荷重から大荷重まで対応。"},
            {"text": "静電気対策（導電性）が必要", "result": "導電性防振ゴム CKA: 高導電性ゴムを使用。振動を吸収しつつ電気を通す。静電気対策や導電性が必要な状況に。"},
            {"text": "特に低い周波数（ゆっくりとした揺れ）の振動に対応したい", "result": "低振動数形防振ゴム KLB: 軽量機械や低速回転機械の防振に特化。低い固有振動数を実現し、精密機械の振動障害を軽減。"},
            {"text": "軽量機器の防振で、さらに特殊な環境や微振動除去に特化したい", "next": "Q3"},
            {"text": "機器の下に「敷くだけ」で使いたい（パッド・マット型）", "next": "Q4"},
            {"text": "特殊なマウント方法（フート、カップ、リング、タイ、クラタイトなど）を希望する", "next": "Q5"},
            {"text": "上記のような特殊要件はない（一般的なボルト固定の防振ゴムを探している）", "next": "Q6"}
        ]
    },
    "Q3": {
        "question": "（軽量機器の詳細）どのような軽量機器の防振ですか？",
        "options": [
            {"text": "非常に軽荷重（0.7kgf～3kgf）で、除振性能を重視", "result": "軽量用防振ゴム KXA/KXB: ゴム硬度15°という非常に低い硬度を実現。軽荷重機器の防振・除振に最適。"},
            {"text": "一般的な軽量機器の防振", "result": "軽量用防振ゴム KP/KQ: ばね定数が低く、軽量機械の防振に特化。水平方向の安定性にも優れる。"},
            {"text": "高温・低温、耐薬品性、難燃性など、特殊な環境下での軽量機器の防振", "result": "軽量用防振ゴム ソフトシリコンゴム (QKA/QKB, QKP, QKQ): -30℃から150℃の広範囲な温度に対応。耐薬品性、耐久性、難燃性に優れる。微振動除去に特化。"},
            {"text": "軽量機器の微振動除去で、パッド型", "result": "軽量用防振パッド ソフトシリコンゴム QHS: パッド型。軽荷重機器の微振動除去、振動を素早く収束させる制振効果。広温度範囲、耐薬品性、難燃性。"}
        ]
    },
    "Q4": {
        "question": "（パッド・マット型の詳細）どのようなパッド・マット型が必要ですか？",
        "options": [
            {"text": "ゴムパッドをはるかに超える高い防振性能が必要で、耐候性や耐塩性も重視する", "result": "スプリングマット SM: ゴムパッドをはるかに超える防振性能。耐候性合成ゴム、重耐塩仕様。カッターで加工容易。"},
            {"text": "幅広い荷重に対応し、安定した防振効果や水平保持、現場での切断加工などを重視する", "result": "防振パッド RHS/KHS/KH/KHL: 軽荷重から重量機械まで対応。RHS形は安定防振。KHS形は水平保持・横安定。KH/KHL形は設置・移動容易、現場切断可能、防音・経済性。"}
        ]
    },
    "Q5": {
        "question": "（特殊マウントの詳細）どのようなマウント方法が必要ですか？",
        "options": [
            {"text": "上下・水平方向に大きな衝撃荷重がかかる移動機械の防振", "result": "タイマウント (REM/REH, RE): 大きな衝撃荷重、移動機械向け。優れた振動吸収性と耐久性。"},
            {"text": "全方向に等しいばね特性で、複雑な振動に安定した防振効果を発揮したい", "result": "カップマウント RC: 全方向に等しいばね特性。横方向の剛性が高く、ゴム部分が金具で保護され耐久性に優れる。"},
            {"text": "床に固着せず、置くだけで設置したい小型・軽量機械の防振・防音", "result": "フートマウント KN: 置くだけ設置。優れた防振・防音効果。設置安定性が良く、床を汚しにくい。"},
            {"text": "広い荷重範囲で低い固有振動数を持つ高性能な簡易防振装置を探している", "result": "リングマウント RM: 広い荷重範囲で一定の低い固有振動数。振動・騒音防止に大きな効果。安定性に優れ、積層や取り付けが容易。"},
            {"text": "振動や衝撃から保護し、同時にシール効果やロックワッシャーの役割も果たしたい", "result": "クラタイト KT: 振動・衝撃保護、振動伝達減少、固体音防止。液体・気体に対する優れたシール効果。ロックワッシャーの役割も。"}
        ]
    },
    "Q6": {
        "question": "（形状による選定）上記に当てはまらない場合、どのような形状・特性の防振ゴムが必要ですか？",
        "options": [
            {"text": "最も一般的で汎用性の高いものを探している", "result": "丸形防振ゴム (KA, KBシリーズ): 構造がシンプルで取り付け容易。小さい設置スペースで比較的大きな荷重を支持でき、圧縮、せん断、傾斜など様々な方向での使用が可能。"},
            {"text": "支持荷重が異なっても高さを一定に保ちたい", "result": "高さ一定丸形防振ゴム (KHA/KHBシリーズ): 支持荷重が異なる場所でも高さが一定に保たれるため、設計・施工が容易。高い防振性能。"},
            {"text": "取り付けスペースを小さくしたい（片側から固定）", "result": "丸形防振ゴム(片側ナット埋込形) (RA, RBシリーズ): 片側にナットが埋め込まれており、取り付けスペースを小さくできる。構造が簡単で安価。"},
            {"text": "主に建築部材として使用し、高周波振動や大荷重に対応したい", "result": "角形防振ゴム (RKシリーズ): 建築部材向け。高周波振動の抑制に優れ、最大24500Nの大荷重を支持可能。せん断方向や傾斜方向にも設置可能。貫通穴タイプは耐震対策にも。"},
            {"text": "加振力の大きな機械や、横方向の揺れが大きい機械の防振をしたい", "result": "V形防振ゴム (KCシリーズ): 加振力の大きな機械向け。複雑な振動系の防振支持に適し、横方向の剛性が高く安定。横方向に加振力のある回転機械の支持に特に有効。"},
            {"text": "低速で定常運転する機械の支持で、上下は柔らかく横は安定させたい", "result": "山形防振ゴム (KDシリーズ): 低速で定常運転する機械の支持に適し、上下方向のばね定数が小さく柔らかい一方で、横方向の安定性に優れる。"},
            {"text": "低周波の振動や低回転の機器に優れ、狭い場所にも取り付けたい", "result": "くら形防振ゴム (KEシリーズ): ゴムのせん断変形を利用。上下方向には柔らかく、長手方向には硬いばね定数を持つ。低周波の振動や低回転の機器に対して優れた防振効果。横幅が狭く支持高さが低いため、狭い場所への取り付けも容易。"}
        ]
    }
};

let currentQuestionId = "Q1";

const questionTextElement = document.getElementById("question-text");
const optionsContainerElement = document.getElementById("options-container");
const resultContainerElement = document.getElementById("result-container");
const resultTextElement = document.getElementById("result-text");
const restartButton = document.getElementById("restart-button");

function displayQuestion(questionId) {
    const questionData = flowchart[questionId];
    questionTextElement.textContent = questionData.question;
    optionsContainerElement.innerHTML = ""; // Clear previous options

    questionData.options.forEach(option => {
        const button = document.createElement("button");
        button.classList.add("option-button");
        button.textContent = option.text;
        button.onclick = () => handleOptionClick(option);
        optionsContainerElement.appendChild(button);
    });

    resultContainerElement.style.display = "none";
    document.getElementById("question-container").style.display = "block";
}

function handleOptionClick(option) {
    if (option.next) {
        currentQuestionId = option.next;
        displayQuestion(currentQuestionId);
    } else if (option.result) {
        displayResult(option.result);
    }
}

function displayResult(result) {
    document.getElementById("question-container").style.display = "none";
    resultContainerElement.style.display = "block";
    resultTextElement.textContent = result;
}

restartButton.onclick = () => {
    currentQuestionId = "Q1";
    displayQuestion(currentQuestionId);
};

// Initial display
displayQuestion(currentQuestionId);