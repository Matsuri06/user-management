import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


interface UserDetail {
    name: string;
    username: string;
    email: string;
    phone: number;
    website: string;
}



const UserDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [user, setUser] = useState<UserDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
        fetchUserDatail();
    }, [id]);

    const fetchUserDatail = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

            if(!response.ok) {
                throw new Error('User not found');
            }

            const data = await response.json();
            setUser(data);
        }   catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        }   finally {
            setLoading(false);
        }
    };

    if (loading) return <div>loading user....</div>;
    if (error) return <div>Error: {error}</div>;
    if (!user) return null;
    return (
        <div className="user-card">
            <p> Name: {user.name}</p>
            <p> UserName : {user.username}</p>
            <p> Email: {user.email} </p>
            <p> Phone Number : {user.phone} </p>
            <p> Website : {user.website} </p>
            <button className='button-delete'>delete</button>
        </div>

    )
};

export default UserDetailPage;


