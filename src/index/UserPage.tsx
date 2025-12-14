import { useEffect, useState } from 'react';
import './UserPage.css'
import { useNavigate } from 'react-router-dom';

interface user {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: number;
    website: string;

}


const Userlist: React.FC = () => {
    const [users, setUsers] = useState<user[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    const navigate = useNavigate();

    const handleUserClick = (userId: number) => {
        navigate(`/user/${userId}`);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch('https://jsonplaceholder.typicode.com/users');

            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }

            const data = await response.json();
            setUsers(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        }
    }


    return (
        <>
            {users.map((users, index) => (
                <div className="user-card">
                    <p> No : {index + 1 }</p>
                    <p> Name : {users.name }</p>
                    <p> UserName : {users.username} </p>
                    <p> Email: {users.email} </p>
                    <p> Phone Number : {users.phone} </p>
                    <p> Website : {users.website} </p>
                    <button className='btn-detail' onClick={() => handleUserClick(users.id)}>
                        detail
                    </button>

                </div>
            ))}
        

        
        </>
            
                  
        
    )
};

export default Userlist;