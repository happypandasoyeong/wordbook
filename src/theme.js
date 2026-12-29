import { createTheme } from '@mui/material/styles'

// MUI 블록에 우리 단어장의 색, 글씨체, 모서리를 입히는 곳
// 색은 여기서 정하지 않고 index.css 의 색 모음(낮 :root, 밤 .dark)을 그대로 가져다 쓴다
const palette = {
  primary: { main: 'var(--forest)', light: 'var(--forest)', dark: 'var(--forest-deep)', contrastText: 'var(--on-forest)' },
  error: { main: 'var(--wrong)', light: 'var(--wrong)', dark: 'var(--wrong)', contrastText: 'var(--paper)' },
  text: { primary: 'var(--ink)', secondary: 'var(--muted-foreground)' },
  background: { default: 'var(--desk)', paper: 'var(--paper)' },
  divider: 'var(--line)',
}

export const theme = createTheme({
  cssVariables: { nativeColor: true, colorSchemeSelector: 'class' }, // 밤이면 html 에 dark 라는 이름표가 붙는다
  colorSchemes: { light: { palette }, dark: { palette } },
  motion: { reducedMotion: 'system' }, // 움직임 줄이기 설정을 따른다
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "'Pretendard Variable', 'Malgun Gothic', sans-serif",
    button: { fontSize: 16, fontWeight: 650, lineHeight: 1.25, letterSpacing: 'inherit', textTransform: 'none' },
  },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } }, // 누를 때 물결 효과는 쓰지 않는다
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
      styleOverrides: {
        root: { minWidth: 0, minHeight: 44, gap: 6, padding: '0 18px', whiteSpace: 'nowrap', '& svg': { width: 18, height: 18, flexShrink: 0 } },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiDialog: { defaultProps: { transitionDuration: 0 } }, // 팝업은 효과 없이 바로 뜬다
    MuiDrawer: { defaultProps: { transitionDuration: 0 } },
    MuiTextField: { defaultProps: { size: 'small', fullWidth: true } },
    MuiOutlinedInput: { styleOverrides: { root: { minHeight: 44, backgroundColor: 'var(--paper)' } } },
    MuiLinearProgress: {
      defaultProps: { variant: 'determinate' },
      styleOverrides: {
        root: { height: 8, borderRadius: 99, backgroundColor: 'var(--track)' },
        bar: { borderRadius: 99, transition: 'transform 0.3s ease-out' },
      },
    },
  },
})
