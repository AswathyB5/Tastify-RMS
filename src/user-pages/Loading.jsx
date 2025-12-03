import React, { useEffect, useState } from 'react'
import logo from '../assets/Dineflow-logo.png'
import '../user-pages/Loading.css'
import { useNavigate } from 'react-router-dom'

const Loading = () => {
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate();
    useEffect(() => {
        const t = setTimeout(() => {
            setLoading(false);
            navigate('/home');
        }, 1500);
        return () => clearTimeout(t);
    }, [navigate]);

    if (loading) {
        return (
            <div className="loadingg">
                <img width={250} height={50} src={logo} alt="Dineflow logo" />
                <div className='loader'>
                    <progress className="progress w-56  text-success bg-transparent"></progress>
                </div>
            </div>
        );
    }

    return (
        <div>
            
        </div>
    )
}

export default Loading