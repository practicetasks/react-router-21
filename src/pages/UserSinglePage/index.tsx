import {data} from "../../data/storage.ts";
import {useParams} from "react-router-dom";

export default function UserSinglePage() {

    const {id} = useParams();

    const numericId = Number(id);
    if (isNaN(numericId)) {
        return <p>некорректный id</p>
    }

    const user = data.find(u => u.id === numericId);

    if (!user) {
        return <p>пользователь с id={numericId} не найден</p>
    }

    return (
        <div>
            <p>id: {user.id}</p>
            <p>name: {user.name}</p>
            <p>age: {user.age}</p>
            <p>createdAt: {user.createdAt.toISOString()}</p>

        </div>
    )
}
