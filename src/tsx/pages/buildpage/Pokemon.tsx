import { useEffect, useState } from "react";

export default function Pokemon() {
    //選択が必要な項目．[テーブル名]
    //::テーブルのカラムから取得するのもありかも
    const chooseItems = [
        "pokemon",
        //["move"],
        //["training"],
    ];
    const [choiceValues, setChoiceValues] = useState<number[]>(
        new Array(chooseItems.length).fill(0)
    );

    const [choiceInfo, setChoiceInfo] = useState<any>({});

    const [tableValues, setTableValues] = useState<any[]>([]);

    const [isOpenRight, setIsOpenRight] = useState(false);
    const [isOpenLeft, setIsOpenLeft] = useState(false);

    useEffect(() => {
        for (const citem of chooseItems) {
            console.log(citem);
            fetch(`http://localhost:3000/values/pokemon/${citem}/jp`)
                .then((res) => res.json())
                .then((data) => {
                    console.log(data);

                    setTableValues(data);
                });
        }
    }, []);

    const sortTableValues = (column: string) => {
        fetch(`http://localhost:3000/values/pokemon/pokemon/jp/sort/${column}`)
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                setTableValues(data);
            });
    };

    const chooseRecord = (index: number, id: number) => {
        const newChoiceValues = [...choiceValues];
        newChoiceValues[index] = id;
        setChoiceValues(newChoiceValues);
    };

    const getRecordAll = (id: number) => {
        console.log(tableValues[id]);
        return tableValues[id];
    };

    return (
        <div>
            <h1>Pokemon</h1>
            <ul>
                {choiceValues.map((value, i) => {
                    const key = chooseItems[i];
                    return (
                        <li key={key}>
                            <button
                                onClick={() => {
                                    setChoiceInfo(getRecordAll(value));
                                    setIsOpenRight(!isOpenRight);
                                }}
                            >
                                {key}:{value}
                            </button>
                        </li>
                    );
                })}
            </ul>
            {isOpenRight && (
                <div className="modal-right">
                    <button onClick={() => setIsOpenRight(false)}>
                        閉じる
                    </button>
                    <button
                        onClick={() => {
                            setIsOpenLeft(!isOpenLeft);
                        }}
                    >
                        選択
                    </button>

                    <h2>モーダル内容</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>項目</th>
                                <th>値</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(choiceInfo).map(([key, value]) => (
                                <tr key={key}>
                                    <td>{key}</td>
                                    <td>{String(value)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {isOpenLeft && (
                <div className="modal-left">
                    <button onClick={() => setIsOpenLeft(false)}>閉じる</button>
                    <h2>モーダル内容</h2>
                    <ul>
                        <li>
                            <button
                                onClick={() => {
                                    sortTableValues("id");
                                }}
                            >
                                デフォルト
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => {
                                    sortTableValues("number");
                                }}
                            >
                                図鑑番号
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => {
                                    sortTableValues("name");
                                }}
                            >
                                名前
                            </button>
                        </li>
                    </ul>
                    <table>
                        <thead>
                            <tr>
                                <th>id</th>
                                <th>図鑑番号</th>
                                <th>名前</th>
                                <th>タイプ1</th>
                                <th>タイプ2</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableValues.map((tableValue) => (
                                <tr key={tableValue.id}>
                                    <td>
                                        <button
                                            onClick={() => {
                                                chooseRecord(0, tableValue.id);
                                                setChoiceInfo(
                                                    getRecordAll(tableValue.id)
                                                );
                                            }}
                                        >
                                            {tableValue.id}
                                        </button>
                                    </td>
                                    <td>{tableValue.number}</td>
                                    <td>{tableValue.name}</td>
                                    <td>{tableValue.type1}</td>
                                    <td>{tableValue.type2}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
