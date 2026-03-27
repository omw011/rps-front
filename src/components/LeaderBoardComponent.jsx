import React, { useEffect, useState } from 'react';
import GameApiClient from '../services/GameApiClient';
import 'bootstrap/dist/css/bootstrap.min.css';

const LeaderBoardComponent = (props) => {
    const [topTenList, setTopTenList] = useState([]);

    const getFirstTenUsers = () => {
        GameApiClient.leaderBoard().then(res => {
            if (res.ok) {
                let boardList = [];
                res.json().then(data => {
                    data.forEach(item => {
                        boardList.push(item);
                    });
                    setTopTenList(boardList);
                });
            }
        });
    };

    useEffect(() => {
        getFirstTenUsers();
    }, [props.flag]);

    return (
        <table className="table">
            <thead>
            <tr>
                <th>사용자</th>
                <th>점수</th>
            </tr>
            </thead>
            <tbody>
            {topTenList.map(a =>
                <tr key={a.userId}>
                    <td>{a.alias}</td>
                    <td>{a.totalScore}</td>
                </tr>
            )}
            </tbody>
        </table>
    );
};

export default LeaderBoardComponent;