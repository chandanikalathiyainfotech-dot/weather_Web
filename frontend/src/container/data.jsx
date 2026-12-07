let videoCache = null;
let videosCache = null;
import { use } from 'react';


function fetchVideo() {
    if (!videoCache) {
        videoCache = new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    id: '1',
                    title: 'First video',
                    description: 'Video description',
                    image: 'blue',
                });
            }, 1000);
        });
    }
    return videoCache;
}

export function useLazyVideoData() {
    return use(fetchVideo());
}

export function data() {
    if (!videosCache) {
        videosCache = new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        id: '1',
                        title: 'First video',
                        description: 'Video description',
                        image: 'blue',
                    },
                ]);
            }, 1000);
        });
    }

    return videosCache;
}

export async function fetchQuote() {
  // Add a fake delay to make waiting noticeable.
  await new Promise((resolve) => {
    setTimeout(resolve, 250);
  });
  return 'The best way to predict the future is to invent it.';
}
