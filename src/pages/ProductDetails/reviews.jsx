import { Button, Rating, TextField } from "@mui/material";
import React, { useState } from "react";
import { useEffect } from "react";
import { useContext } from "react";
import { MyContext } from "../../App";
import { fetchDataFromApi, postData } from "../../utils/api";

const Reviews = (props) => {
  const [reviews, setReviews] = useState({
    image: "",
    userName: "",
    review: "",
    rating: "",
    userId: "",
    productId: "",
  });

  const [reviewData, setReviewData] = useState();

  const context = useContext(MyContext);

  // useEffect ..............
  useEffect(() => {
    console.log(props?.productId);
    setReviews(() => ({
      ...reviews,
      image: context?.userData?.avatar,
      userName: context?.userData?.name,
      userId: context?.userData?._id,
      productId: props?.productId,
    }));

    getReviews();
  }, [context?.userData, props]);

  // ....... Onchange Input >>>>>>>>>>>
  const onchangeInput = (e) => {
    setReviews(() => ({
      ...reviews,
      review: e.target.value,
    }));
  };

  // >............ addReview ............
  const addReview = (e) => {
    e.preventDefault();
    console.log(reviews);

    if (reviews?.review !== "") {
      postData("/api/user/addReview", reviews).then((res) => {
        if (res?.error === false) {
          context.openAlertBox("success", res?.message);
          setReviews(() => ({
            ...reviews,
            review: "",
            rating: 1,
          }));

          getReviews();
        } else {
          context.openAlertBox("error", res?.message);
        }
      });
    } else {
      context.openAlertBox("error", "Please add review");
    }
  };

  const getReviews = () => {
    fetchDataFromApi(`/api/user/getReviews?productId=${props?.productId}`).then(
      (res) => {
        setReviewData(res?.reviews);
        props?.setReviewCount(res?.reviews?.length);
      }
    );
  };

  return (
    <div className="w-full productReviewsContainer">
      <h2 className="text-[22px]">Customer question & answer</h2>

      {reviewData?.lenght !== 0 && (
        <div className="scroll pr-5 w-full max-h-[300px] overflow-y-scroll overflow-x-hidden mt-5">
          {reviewData?.map((review, index) => {
            return (
              <div className="review pt-5 pb-5 border-b border-[rgba(0,0,0,0.1)] w-full flex items-center justify-between">
                <div className="info w-[60%] flex items-center gap-3">
                  <div className="img w-[80px] h-[80px] overflow-hidden rounded-full">
                    <img
                      src={review?.image}
                      className="!w-full !h-full object-cover"
                      alt=""
                    />
                  </div>
                  <div className="w-[80%]">
                    <h4 className="text-[16px]">{review?.username}</h4>
                    <h5 className="text-[13px] mb-0">
                      {review?.createdAt?.split("T")[0]}
                    </h5>
                    <p className="!mt-0 !mb-0">{review?.review}</p>
                  </div>
                </div>

                <Rating name="half-rating" defaultValue={1} readOnly />
              </div>
            );
          })}
        </div>
      )}

      <br />

      <div className="reviewForm bg-[#f1f1f1] p-4 rounded-md">
        <h2 className="text-[18px]">Add a review</h2>
        <form className="w-full mt-5" onSubmit={addReview}>
          <TextField
            value={reviews.review}
            id="outlined-multiline-flexible"
            label="write a review"
            multiline
            onChange={onchangeInput}
            name="review"
            className="w-full"
            rows={5}
          />
          <br /> <br />
          <Rating
            name="half-rating"
            // defaultValue={1}
            value={reviews.rating}
            onChange={(event, newValue) => {
              setReviews(() => ({
                ...reviews,
                rating: newValue,
              }));
            }}
          />
          <div className="flex items-center mt-5">
            <Button type="submit" className="btn-org">
              Submit Review
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Reviews;
