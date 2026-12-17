// Location tour: a reference for how each set is framed and lit. Not an episode.
export default ({PX,PL,C,lit,cast})=>{const{hero,k2,tina,gus}=cast;const two=(X,z=4)=>{hero.at(X-1.5,0,z,.12).idle(1).ex('smile','up');k2.at(X+2,0,z-1.6,-.15).idle(2).ex('smile')};
const v=(k,m,f)=>u=>{const X=PX[k];lit(m,X,0);two(X);f&&f(u);C(X+.6,5.6,24,X,6.3,-6,48)};
return{sets:{city:'city',cityn:'city',island:'island',snow:'snow',moonbase:'moonbase',camp:'camp',castle:'castle',park:'park'},shots:{city:v('city','noon'),cityn:v('city','moon'),island:v('island','noon'),snow:v('snow','snow',u=>PL.snowfall(u)),moonbase:v('moonbase','space'),camp:v('camp','moon',u=>PL.flicker(u)),castle:v('castle','day'),park:v('park','noon',u=>PL.spin(u))}}}
