import React from 'react';
import ReactImageMagnify from 'react-image-magnify';
import img from './work.jpg';

export default function For_image() {
  return (
    <div className="box">
        
        <div className="photo">
            <ReactImageMagnify 
                {
                    ...{
                        smallImage: {
                            alt : "Sorry, can not write Picture",
                            isFluidWidth : true, // Ժառանգի div_ի Չափերը,
                            src : img
                        },
                        largeImage : {
                            src : img,
                            width : 1500,
                            height : 1500,
                        },
                        enlargedImagePosition : "beside" // Who?
                    }
                }
            />
        </div>

    </div>
  )
}


