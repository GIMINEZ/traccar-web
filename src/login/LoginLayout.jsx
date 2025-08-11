import { useMediaQuery, Paper } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useTheme } from '@mui/material/styles';
import LogoImage from './LogoImage';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'flex',
    flexDirection: 'column', // Ajouté pour empiler verticalement
    alignItems: 'center',
    justifyContent: 'flex-start', // Centrer horizontalement
    height: '100vh', // Pour centrer verticalement
    background: theme.palette.background.default,
    paddingTop: theme.spacing(6), // Ajoute un espace en haut si besoin
  },
  logo: {
    marginBottom: theme.spacing(20),
    marginTop: theme.spacing(0),
    // marginTop: 0,
    [theme.breakpoints.up('sm')]: {
      marginBottom: theme.spacing(10), // Tablette
    },
    [theme.breakpoints.up('md')]: {
      marginBottom: theme.spacing(16), // Desktop
    },
    width: 120,
    height: 120,
  },
  sidebar: {
    display: 'flex', 
    justifyContent: 'center',
    alignItems: 'center',
    background: theme.palette.primary.main,
    paddingBottom: theme.spacing(5),
    width: theme.dimensions.sidebarWidth,
    [theme.breakpoints.down('lg')]: {
      width: theme.dimensions.sidebarWidthTablet,
    },
    [theme.breakpoints.down('sm')]: {
      width: '0px',
    },
  },
  paper: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    boxShadow: '-2px 0px 16px rgba(0, 0, 0, 0.25)',
    padding: theme.spacing(6),
    minWidth: 120,
    maxWidth: 300,
    // maxWidth: theme.spacing(52),
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      minWidth: 320,
      maxWidth: 400,
      padding: theme.spacing(3),
    },
    [theme.breakpoints.up('md')]: {
      minWidth: 320,
      maxWidth: 480,
      padding: theme.spacing(5),
    },
    [theme.breakpoints.up('lg')]: {
    minWidth: 480,
    maxWidth: 600,
    padding: theme.spacing(6),
    },
    
    // flex: 1,
    // boxShadow: '-2px 0px 16px rgba(0, 0, 0, 0.25)',
    // [theme.breakpoints.up('lg')]: {
    //   padding: theme.spacing(5, 25, 0, 0),
    // },
  },
  // form: {
  //   // maxWidth: theme.spacing(52),
  //   // padding: theme.spacing(5),
  //   width: '100%',
  // },
}));

const LoginLayout = ({ children }) => {
  const { classes } = useStyles();
  const theme = useTheme();

  return (
    <main className={classes.root}>
       <LogoImage className={classes.logo} color={theme.palette.primary.main} />
      <Paper className={classes.paper}>
        <form className={classes.form}>
          {children}
        </form>
      </Paper>
    </main>
  );
};

export default LoginLayout;
