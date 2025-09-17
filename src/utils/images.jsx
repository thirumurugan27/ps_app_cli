import React, { useState, useEffect } from 'react';
import { Image } from 'react-native';
import { getData } from './session';

const UserImage = ({ url, style }) => {
  const [imageSource, setImageSource] = useState(null);

  useEffect(() => {
    const fetchImage = async () => {
      const token = await getData('auth_token');
      setImageSource({
        uri: url,
        headers: {
          Cookie: `PS=${token}`,
        },
      });
    };

    fetchImage();
  }, [url]);

  return imageSource ? (
    <Image resizeMode="stretch" style={style} source={imageSource} />
  ) : null;
};

export default UserImage;
