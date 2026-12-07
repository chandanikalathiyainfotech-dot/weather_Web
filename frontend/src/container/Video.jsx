function Thumbnail({ video }) {
    return (
        <div
            aria-hidden="true"
            tabIndex={-1}
            className={`thumbnail ${video.image}`}
        />
    );
}

export function Video({ video }) {
    return (
        <div className="video">
            <div className="link">
                <Thumbnail video={video} />

                <div className="info">
                    <div className="video-title">
                        {video.title}
                    </div>

                    <div className="video-description">
                        {video.description}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function VideoPlaceholder() {
    const video = { image: 'loading' };

    return (
        <div className="video">
            <div className="link">
                <Thumbnail video={video} />

                <div className="info">
                    <div className="video-title loading" />
                    <div className="video-description loading" />
                </div>
            </div>
        </div>
    );
}