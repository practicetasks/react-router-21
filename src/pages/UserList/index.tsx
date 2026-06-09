import {data} from "../../data/storage.ts";
import {Link} from "react-router-dom";

export default function UserList() {
    return (
        <div className={"items-list"}>
            {data.map(user => (
                <Link  key={user.id} to={"/users/" + user.id}>
                    <div style={{border: '1px solid black'}}>
                        <p>
                            {user.id} – {user.name}
                        </p>
                    </div>
                </Link>

            ))}
        </div>
    )
}