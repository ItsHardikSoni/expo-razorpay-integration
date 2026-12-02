### iOS Build Error: Resource Fork or Finder Information

Error:
resource fork, Finder information, or similar detritus not allowed

Solution:

xattr -cr node_modules/expo-modules-jsi

rm -rf node_modules/expo-modules-jsi/apple/.DerivedData

npx expo run:ios