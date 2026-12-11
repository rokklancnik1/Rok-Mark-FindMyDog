import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Breed } from '@/data/breeds';
import { getBreedImage } from '@/data/breed-images';
import { colors } from '@/theme';

type BreedImageProps = {
  breed: Breed;
  size: number;
  /** Okrogla sličica (seznami) ali pravokotna slika (podrobnosti). */
  rounded?: boolean;
};

/** Fotografija pasme. Če slike ni ali se ne naloži (npr. brez interneta), pokaže emoji. */
export default function BreedImage({ breed, size, rounded = true }: BreedImageProps) {
  const image = getBreedImage(breed.id);
  const [failed, setFailed] = useState(false);

  const shape = {
    width: rounded ? size : '100%',
    height: size,
    borderRadius: rounded ? size / 2 : 16,
  } as const;

  if (!image || failed) {
    return (
      <View style={[styles.fallback, shape]}>
        <Text style={{ fontSize: size * 0.55 }}>{breed.emoji}</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: image.uri }}
      style={[styles.image, shape]}
      contentFit="cover"
      transition={200}
      cachePolicy="disk"
      accessibilityLabel={`Fotografija pasme ${breed.name}`}
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: colors.secondary,
  },
  fallback: {
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
