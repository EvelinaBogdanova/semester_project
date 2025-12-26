import React from 'react';
import Footer from '../components/Footer';

function Home() {
    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ color: '#12735e', fontSize: '3rem', marginBottom: '20px' }}>Мир животных</h1>
                <p style={{ fontSize: '1.2rem', color: '#64748b', lineHeight: '1.6' }}>
                    Животные, и их виды.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px',
                marginBottom: '40px'
            }}>
                <div style={{
                    background: 'linear-gradient(132deg, rgb(42, 170, 78) 0%, rgb(66, 125, 94) 100%)',
                    padding: '30px',
                    borderRadius: '15px',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Хищники</h3>
                    <p style={{ lineHeight: '1.6' }}>
                        Хищники - питаютса мясом, охотятса на других животных.
                    </p>
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv8IZ8nlacvix1o1_-gsuqhN5gn0BxpZWCfg&s"
                        alt="Хищные животные"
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
                    background: 'linear-gradient(135deg,rgb(157, 137, 20) 0%,rgb(215, 179, 17) 100%)',
                    padding: '30px',
                    borderRadius: '15px',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Травоядные</h3>
                    <p style={{ lineHeight: '1.6' }}>
                        Травоядные животные не питаютса мясом, они едят траву плоды с деревьев или кустов
                    </p>
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaEF2YjCkEQR8kBNkbhF6I9J2CdAhj52kmag&s"
                        alt="один из тровоядных животных, зебра"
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
                    background: 'linear-gradient(135deg,rgb(97, 131, 17) 0%,rgb(103, 155, 69) 100%)',
                    padding: '30px',
                    borderRadius: '15px',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Всеядные</h3>
                    <p style={{ lineHeight: '1.6' }}>
                        Всеядные животные питаютса и мясом и растительностью
                    </p>
                    <img
                        src="https://ecoportal.info/wp-content/uploads/2019/07/obyknovenniy-ezh-544x361.jpg"
                        alt="Ежик"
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
                background: 'linear-gradient(135deg,rgb(48, 76, 18) 0%,rgb(102, 117, 61) 100%)',
                padding: '40px',
                borderRadius: '20px',
                textAlign: 'center',
                color: 'white',
                boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
            }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '15px' }}>Исследуйте удивительную природу вместе с нами!</h3>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
                    Здесь вы найдёте фотографии и описания животных со всего мира.
                </p>
                <img
                    src="https://sun9-74.userapi.com/impg/JXVTwBf8cCy_AL13x6ypdEvLGLddqbo__HJ_pQ/zkxgom3WShg.jpg?size=498x259&quality=96&sign=9d2c0ece3133a94093559e25576c254b&type=album"
                    alt="Природа"
                    style={{width: '100%', maxWidth: '600px', height: '200px', objectFit: 'cover', borderRadius: '10px', marginTop: '25px'}}
                />
            </div>
            <Footer />
        </div>
    )
}

export default Home;