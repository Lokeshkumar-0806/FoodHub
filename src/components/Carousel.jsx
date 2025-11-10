import React from 'react';

export default function Carousel() {
    const imageStyle = {
        width: '100%',             // stretch full width
        height: '600px',           // fixed height
        objectFit: 'cover',        // fill without distorting
        objectPosition: 'center',  // keep subject centered
        display: 'block'           // remove inline spacing
    };

    const captionStyle = {
        zIndex: 10,
        bottom: '20px',
        top: 'auto'
    };

    const searchBoxStyle = {
        maxWidth: '300px',
        marginRight: '10px'
    };

    return (
        <div>
            <div id="carouselExampleFade" className="carousel slide carousel-fade" data-bs-ride="carousel">
                <div className="carousel-inner">

                    {/* First Slide - Pasta */}
                    <div className="carousel-item active">
                        <img
                            src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1169&auto=format&fit=crop"
                            alt="Delicious Pasta"
                            style={imageStyle}
                        />
                        <div className="carousel-caption" style={captionStyle}>
                            <h3>Find Your Favorite Food</h3>
                            <div className="d-flex justify-content-center">
                                <input type="search" placeholder="Search for meals..." className="form-control" style={searchBoxStyle} />
                                <button className="btn btn-success">Search</button>
                            </div>
                        </div>
                    </div>

                    {/* Second Slide - Burger */}
                    <div className="carousel-item">
                        <img
                            src="https://images.unsplash.com/photo-1551782450-17144efb9c50?auto=format&fit=crop&w=1400&q=80"
                            alt="Burger"
                            style={imageStyle}
                        />
                        <div className="carousel-caption" style={captionStyle}>
                            <h3>Find Your Favorite Food</h3>
                            <div className="d-flex justify-content-center">
                                <input type="search" placeholder="Search for meals..." className="form-control" style={searchBoxStyle} />
                                <button className="btn btn-success">Search</button>
                            </div>
                        </div>
                    </div>

                    {/* Third Slide - Noodles with Shrimp */}
                    <div className="carousel-item">
                        <img
                            src="https://plus.unsplash.com/premium_photo-1728412897842-06f0fc4c2ec6?q=80&w=1245&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Noodles with Shrimp"
                            style={imageStyle}
                        />
                        <div className="carousel-caption" style={captionStyle}>
                            <h3>Find Your Favorite Food</h3>
                            <div className="d-flex justify-content-center">
                                <input type="search" placeholder="Search for meals..." className="form-control" style={searchBoxStyle} />
                                <button className="btn btn-success">Search</button>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Controls */}
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    );
}
