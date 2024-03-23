import { GlobalStyles } from './styles';

export const ButtonStyles = {
  defaultButton: {
    defaultStyle: {
      justifyContent: "center",
      backgroundColor: GlobalStyles.colors.secondary,
    },
    pressed: {
      opacity: 0.5,
    },
  },
  cancelButton:{
    backgroundColor: GlobalStyles.colors.red,
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',

  },
  saveButton:{
    backgroundColor: GlobalStyles.colors.secondary,
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTitle:{
    color: GlobalStyles.colors.white,
    fontSize: GlobalStyles.fontSizes.large,
  },
};
