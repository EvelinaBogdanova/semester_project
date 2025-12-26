import React from 'react';
import Footer from '../components/Footer';

function Home() {
    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ color: '#1e3a8a', fontSize: '3rem', marginBottom: '20px' }}>Мир природы</h1>
                <p style={{ fontSize: '1.2rem', color: '#64748b', lineHeight: '1.6' }}>
                    Добро пожаловать на сайт о природе
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px',
                marginBottom: '40px'
            }}>
                <div style={{
                    background: 'linear-gradient(132deg, rgb(100, 170, 42) 0%, rgb(83, 125, 66) 100%)',
                    padding: '30px',
                    borderRadius: '15px',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Растения</h3>
                    <p style={{ lineHeight: '1.6' }}>
                        Растения — это удивительная часть природы, обеспечивающая нас воздухом и пищей.
                    </p>
                    <img
                        src="https://watchandlearn.scholastic.com/content/dam/classroom-magazines/watchandlearn/videos/animals-and-plants/plants/what-are-plants-/What-Are-Plants.jpg"
                        alt="Растения"
                        style={{
                            width: '100%',
                            height: '150px',
                            objectFit: 'cover',
                            borderRadius: '10px',
                            marginTop: '15px'
                        }}
                    />
                </div>

                <div style={{
                    background: 'linear-gradient(135deg, #f093fd 0%, #f5576c 100%)',
                    padding: '30px',
                    borderRadius: '15px',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Самое большое дерево</h3>
                    <p style={{ lineHeight: '1.6' }}>
                        Изучайте удивительный мир растений: их разнообразие, строение, среду обитания и роль в природе. Откройте для себя, как растения питаются, растут и помогают нам жить на планете.
                    </p>
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRJyoVGszDOlSbShjnMF2TSjNScSm4tItpnQ&s"
                        alt="Самое большое дерево в мире — это гигантская секвойя «Генерал Шерман»"
                        style={{
                            width: '100%',
                            height: '150px',
                            objectFit: 'cover',
                            borderRadius: '10px',
                            marginTop: '15px'
                        }}
                    />
                </div>

                <div style={{
                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    padding: '30px',
                    borderRadius: '15px',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Животные</h3>
                    <p style={{ lineHeight: '1.6' }}>
                        Изучайте удивительный мир животных: их разнообразие, строение,
                        среду обитания и роль в природе. Откройте для себя, как животные питаются,
                        двигаются и помогают нам жить на планете.
                    </p>
                    <img
                        src="https://th.bing.com/th/id/R.df6ec5389eed7ba3084c0eb6a17a0137?rik=LDcCDJvcbfj5Pw&riu=http%3a%2f%2fyogi.y.o.pic.centerblog.net%2fo%2f3c07f594.jpg&ehk=kKA%2fb71kFenp1BZZ3DjlN9f20sQ1%2fyouLGZJu8ruKic%3d&risl=&pid=ImgRaw&r=0"
                        alt="Животные"
                        style={{
                            width: '100%',
                            height: '150px',
                            objectFit: 'cover',
                            borderRadius: '10px',
                            marginTop: '15px'
                        }}
                    />
                </div>
            </div>

            <div style={{
                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                padding: '40px',
                borderRadius: '20px',
                textAlign: 'center',
                color: 'white',
                boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
            }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '15px' }}>Исследуйте удивительную природу вместе с нами!</h3>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
                    Здесь вы найдёте интересные факты,
                    фотографии и описания растений и животных со всего мира.
                </p>
                <img
                    src="https://tse1.mm.bing.net/th/id/OIP.7Ze7iN8UFBhT4htHCUH8IAHaEK?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
                    alt="Природа"
                    style={{width: '100%', maxWidth: '600px', height: '200px', objectFit: 'cover', borderRadius: '10px', marginTop: '25px'}}
                />
            </div>
            <Footer />
        </div>
    )
}

export default Home;