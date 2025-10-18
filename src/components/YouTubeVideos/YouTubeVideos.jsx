import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
const YouTube = () => {
  const [youTubeVideos, setYouTubeVideos] = useState([]);
  //use effect to fetch data from youtube api

  const apikey = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    const getAppleVideos = async () => {
      try {
        const response = await fetch(
          `https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId=UCE_M8A5yxnLfW0KghEeajjw&maxResults=9&order=date&key=${apikey}`
        );

        const data = await response.json();
        setYouTubeVideos(data?.items);
        console.log(data);
      } catch (error) {
        console.log("the error is", error);
      }
    };
    getAppleVideos();
  }, []);
  //log the data to the console to see the structure of the data
  // console.log(youTubeVideos)
  return (
    <div className="allVideosWrapper">
      <div className="container">
        <div className="row h-100 align-items-center justify-content-center text-center">
          <div className="col-12">
            <div className="title-wraper bold video-title-wrapper">
              Latest Videos <br />
              <br />
            </div>
          </div>

          {youTubeVideos.map((singleVideo, i) => {
            let vidId = singleVideo.id.videoId;
            let vidlink = `https://www.youtube.com/watch?v=${vidId}`;

            let videoWrapper = (
              <div key={i} className="col-sm-12 col-md-4">
                <div className="singleVideoWrapper">
                  <div className="videoThumbnail">
                    <a href={vidlink} target="_blank">
                      <img src={singleVideo.snippet.thumbnails.high.url} />
                    </a>
                  </div>
                  <div className="videoInfoWrapper">
                    <div className="videoTitle">
                      <a href={vidlink} target="_blank">
                        {singleVideo.snippet.title}
                      </a>
                    </div>
                    <div className="videoDesc">
                      {singleVideo.snippet.description}
                    </div>
                  </div>
                </div>
              </div>
            );
            return videoWrapper;
          })}
        </div>
      </div>
    </div>
  );
};

export default YouTube;
