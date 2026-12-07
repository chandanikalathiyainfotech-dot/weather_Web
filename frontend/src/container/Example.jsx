import React, {
    addTransitionType,
    startTransition,
    Suspense,
    use,
    useState,
    ViewTransition
} from "react";

import { Video, VideoPlaceholder } from './Video';
import { useLazyVideoData, data,fetchQuote } from './data';
import { ProfileCard, ProfileCardLoading } from "./ProfileCard";
import { VanillaProfileCard } from "./VanillaProfileCard";
import { freshImageUrl, freshStylesheetUrl } from "./resource";

function LazyVideo() {
    const video = useLazyVideoData();

    return <Video video={video} />;
}

function Item() {
    const videos = use(data());

    return (
        <ViewTransition
            enter={{
                'add-video-back': 'slide-in-back',
                'add-video-forward': 'slide-in-forward',
            }}
            exit={{
                'remove-video-back': 'slide-in-forward',
                'remove-video-forward': 'slide-in-back',
            }}
        >
            {videos.map(video => (
                <Video key={video.id} video={video} />
            ))}
        </ViewTransition>
    );
}

function Example() {
    const [showItem, setShowItem] = useState(false);
    const [showItem1, setShowItem1] = useState(false);
    const [resources, setResources] = useState(null);

    return (
        <>
            <button
                type="button"
                onClick={() => setShowItem(prev => !prev)}
            >
                {showItem ? '➖' : '➕'}
            </button>

            <Suspense fallback={<VideoPlaceholder />}>
                {showItem && (
                    <ViewTransition>
                        <LazyVideo />
                    </ViewTransition>
                )}
            </Suspense>

            <div className="button-container">
                <button
                    onClick={() => {
                        startTransition(() => {
                            addTransitionType(
                                showItem1
                                    ? 'remove-video-back'
                                    : 'add-video-back'
                            );

                            setShowItem1(prev => !prev);
                        });
                    }}
                >
                    ⬅️
                </button>

                <button
                    onClick={() => {
                        startTransition(() => {
                            addTransitionType(
                                showItem1
                                    ? 'remove-video-forward'
                                    : 'add-video-forward'
                            );

                            setShowItem1(prev => !prev);
                        });
                    }}
                >
                    ➡️
                </button>
            </div>

            {showItem1 && (
                <Suspense fallback={<VideoPlaceholder />}>
                    <Item />
                </Suspense>
            )}


            <>
                <button
                    onClick={() => {
                        startTransition(() => {
                            setResources({
                                quotePromise: fetchQuote(),
                                stylesheet: freshStylesheetUrl(),
                                image: freshImageUrl(),
                            });
                        });
                    }}>
                    Show profile
                </button>

                {resources && (
                    <ViewTransition update='auto' default='none'>
                        <Suspense fallback={<ProfileCardLoading />}>
                            <ProfileCard resources={resources} />
                        </Suspense>
                    </ViewTransition>
                )}

                <hr />

                <VanillaProfileCard />
            </>
        </>
    );
}

export default Example;