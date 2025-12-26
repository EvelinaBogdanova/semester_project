import React from 'react';
import Footer from '../components/Footer';

function Home() {
    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ color: '#12735e', fontSize: '3rem', marginBottom: '20px' }}>Кустарники</h1>
                <p style={{ fontSize: '1.2rem', color: '#64748b', lineHeight: '1.6' }}>
                    Кусты бывают разные.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px',
                marginBottom: '40px'
            }}>
                <div style={{
                    background: 'linear-gradient(132deg, rgb(99, 137, 154) 0%, rgb(20, 101, 112) 100%)',
                    padding: '30px',
                    borderRadius: '15px',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Кусты с цветами</h3>
                    <p style={{ lineHeight: '1.6' }}>
                        обычьно это кусты для жикорации на них растут розы серень и другое.
                    </p>
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBEfpeKgq5VDc0M_XZ_wWnfMqABmeSJvxywg&s"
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
                    background: 'linear-gradient(135deg,rgb(167, 162, 114) 0%,rgb(163, 183, 117) 100%)',
                    padding: '30px',
                    borderRadius: '15px',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Декоративные</h3>
                    <p style={{ lineHeight: '1.6' }}>
                        они успользуютса ка декорация в саду на них не растут ягоды, могут расти цветы
                    </p>
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3AzIhOSvjMspgmcfdfh2qLz0T5oRJCYmJgQ&s"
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
                    background: 'linear-gradient(135deg,rgb(139, 186, 30) 0%,rgb(99, 181, 44) 100%)',
                    padding: '30px',
                    borderRadius: '15px',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>кусты с ягодами</h3>
                    <p style={{ lineHeight: '1.6' }}>
                        это кусты дающее плоды (ягоды)
                    </p>
                    <img
                        src="https://apteka-sadivnyka.ua/content/uploads/images/17a1155f8a31d2fc9fe681d3635a5e28.jpg"
                        alt="кусты с ягодами"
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
                background: 'linear-gradient(135deg,rgb(97, 152, 39) 0%rgb(150, 182, 63)) 100%)',
                padding: '40px',
                borderRadius: '20px',
                textAlign: 'center',
                color: 'white',
                boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
            }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '15px' }}>Исследуйте удивительную природу вместе с нами!</h3>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
                    самые обычьные кусты которые растут в лесу на них растут цветы или ягоды
                </p>
                <img
                    src="https://agrostory.com/upload/medialibrary/0c6/0c65266164f74db71beaac17d8bd5a7c.jpg"
                    alt="Природа"
                    style={{width: '100%', maxWidth: '600px', height: '200px', objectFit: 'cover', borderRadius: '10px', marginTop: '25px'}}
                />
            </div>
            <Footer />
        </div>
    )
}

export default Home;