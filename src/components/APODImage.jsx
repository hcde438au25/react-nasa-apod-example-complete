import React from 'react';

const APODImage = ({ data }) => {
    return (
        <div>
            <h2>{data.title}</h2>
            <p>{data.date}</p>
            {data.media_type === 'image' ? (
                <img src={data.url} alt={data.title} style={{ maxWidth: '100%', height: 'auto' }} />
            ) : (
                <p>Today's APOD is not an image.</p>
            )}
            <p>{data.explanation}</p>
        </div>
    );
};

export default APODImage;
