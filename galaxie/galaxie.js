/* Galaxie (24.12.2026, Julian): psychedelische Galaxie als Hintergrund der drei Sprachkurse.
   Klavier, Volleyball, Kolben und Serotonin sind überall dabei, das Essen passt zur Sprache.
   Zweite Fassung am selben Tag: Die Galaxie sitzt in einem Kopf (Neonkontur) vor einem schwach
   durchscheinenden Gehirn und wird über Myzel von Zauberpilzen gespeist. kopf.webp: R = Abstand zur
   Kopfkontur, G = Relief des Gehirns, B = Maske des Gehirns; Koordinaten 1000 x 1240.
   Die Objekte sind mit Blender gerendert und als Tuschezeichnung übermalt (objekte-blender.py, objekte-tusche.py). Läuft nur, wenn data-scene="galaxie" aktiv ist,
   und pausiert, sobald die Szene hinter Listen verschwindet (--dim) oder die App im Hintergrund liegt. */
(()=>{
const D=document.documentElement,sky=document.getElementById("sky"),base=document.currentScript.src.replace(/[^/]*$/,"");
const KURS={
 es:{obj:["avocado","chili","corn"],c:[[.62,.36,.62],[.44,.36,.42],[.00,.16,.30]],bg:[.075,.018,.15]},
 da:{obj:["snegl","hotdog","smorre"],c:[[.34,.50,.66],[.40,.38,.36],[.62,.30,.10]],bg:[.010,.040,.125]},
 nl:{obj:["wafel","gouda","tulip"],c:[[.66,.40,.46],[.42,.34,.46],[.04,.20,.52]],bg:[.095,.020,.105]}
}[document.currentScript.dataset.kurs];
if(!KURS||!sky)return;
const box=document.createElement("div");box.id="gx";box.innerHTML="<canvas></canvas>";sky.insertBefore(box,document.getElementById("dim"));
/* WebGL rechnet unsichtbar, gezeigt wird eine 2D-Kopie: Chrome ließ sonst oben hinter der Kopfzeile einen Streifen der WebGL-Fläche leer. */
const cv=box.firstChild,c2=cv.getContext("2d"),gc=document.createElement("canvas"),gl=gc.getContext("webgl",{alpha:true,antialias:false,powerPreference:"low-power"});

/* ---- Himmel: Spiralgalaxie mit verwirbelten Farbbändern ---- */
const FS=`precision highp float;uniform vec2 r;uniform float t;uniform vec2 ce;uniform float u;uniform vec3 A,B,C,G;uniform sampler2D K;uniform vec4 hd;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
vec3 pal(float x){return A+B*cos(6.2832*(x+C));}
float st(vec2 p,float k,float d){p*=k;vec2 i=floor(p),f=fract(p)-.5;float a=h(i);if(a<d)return 0.;vec2 o=vec2(h(i+7.),h(i+13.))-.5;float l=length(f-o*.7);return (1.-smoothstep(.0,.09*a,l))*(.55+.45*sin(t*(.6+a*2.)+a*50.));}
void main(){
 vec2 q=(gl_FragCoord.xy-ce)/u;float ro=-.42;vec2 p=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*q;p.y*=1.55;
 float d=length(p)+1e-4,a=atan(p.y,p.x),tw=t*.045;
 vec2 w=vec2(fb(q*1.7+tw),fb(q*1.7+vec2(5.2,1.3)-tw*.8));
 float sp=a*2.-log(d+.05)*4.6-t*.11+(w.x-.5)*3.4;
 vec2 e=vec2(cos(sp*.5),sin(sp*.5))*(.7+d);
 float f=fb(e*1.7+w*2.2+vec2(0.,tw));
 float arm=pow(.5+.5*cos(sp),1.5)*(1.-smoothstep(.12,1.75,d));
 float ri=.5+.5*sin((f*2.6+w.y*1.8-d*1.1)*9.+t*.22);
 vec3 c1=pal(f*1.15+d*.42-t*.018),c2=pal(w.x*1.3-d*.35+.45+t*.012);
 vec2 k=(gl_FragCoord.xy-hd.xy)/hd.zw;k.y=1.-k.y;vec3 T=texture2D(K,clamp(k,.002,.998)).rgb;
 float sd=(T.r-.5)*240.;vec2 o=max(vec2(-k.x,k.x-1.),0.);sd-=(o.x+o.y+max(-k.y,0.))*900.;
 float drin=smoothstep(-6.,34.,sd),hirn=T.b*drin;
 // aussen: stille Nacht mit einem Hauch Nebel
 vec3 nacht=G*max(.6,1.05-.25*length(q))+max(c2,0.)*pow(fb(q*1.25+w*2.6),2.6)*.20;
 // innen: die Galaxie
 vec3 c=G*.55+max(c2,0.)*pow(fb(q*1.25+w*2.6),1.9)*.70;
 c+=max(c1,0.)*arm*(.45+f*1.9);
 vec3 c3=max(pal(f*2.1-d*.5+t*.02+.3),0.);c+=c3*pow(ri,5.)*(.34+1.15*arm)*(1.-smoothstep(.3,2.1,d));
 c*=1.-.42*smoothstep(.58,.76,fb(e*2.4+9.))*smoothstep(.12,.4,d);
 // Gehirn: Furchen dunkeln die Galaxie leicht ab, Windungen schimmern durch
 c*=mix(1.,.22+1.22*T.g,hirn*.88);
 c+=vec3(1.,.90,.80)*(.085/(d*d*5.+.075))*.42+pal(.1+t*.012)*.08/(d+.22);
 float schl=1.-smoothstep(620.,1120.,k.y*1240.);c=mix(nacht*1.3,c,drin*(.16+.84*schl));c=mix(nacht,c,drin);
 c+=(vec3(.95,.76,.80)*.42+max(c1,0.)*.20)*T.g*hirn*(.85+.15*sin(t*.5));
 c+=vec3(1.,.86,.84)*pow(clamp(T.b*(1.-T.b)*4.,0.,1.),1.5)*.30*(1.-smoothstep(820.,1010.,k.y*1240.))*drin;
 float s=st(q+3.,17.,.80)+st(q+9.,34.,.84)*.7;c+=s*vec3(1.,.95,1.)*(1.-.5*hirn);
 // weiches Licht um die Neonkontur
 float ne=abs(sd);c+=vec3(.86,.93,1.)*(.26*exp(-ne*.085)+.11*exp(-ne*.026))*(.86+.14*sin(t*.7))*step(k.y,1.02);
 c=1.-exp(-c*1.22);float l=dot(c,vec3(.3,.55,.15));c=clamp(mix(vec3(l),c,1.30),0.,1.);
 float y=gl_FragCoord.y/r.y;c*=1.-.40*smoothstep(.76,.97,y);c*=.6+.4*smoothstep(.0,.2,y);
 gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.*1.5,1.);}`;
let U=null;
function setup(){if(!gl)return;const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
 const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(P));gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,"p");const loc=gl.getAttribLocation(P,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 U={};for(const k of["r","t","ce","u","A","B","C","G","K","hd"])U[k]=gl.getUniformLocation(P,k);
 gl.uniform3fv(U.A,KURS.c[0]);gl.uniform3fv(U.B,KURS.c[1]);gl.uniform3fv(U.C,KURS.c[2]);gl.uniform3fv(U.G,KURS.bg);
 const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([128,0,0]));gl.uniform1i(U.K,0);
 const im=new Image();im.onload=()=>{if(!U)return;gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
  for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);cv.classList.add("da")};im.src=base+"kopf.webp"}
try{setup()}catch(e){U=null;console.warn("Galaxie: Shader nicht verfügbar, Standbild bleibt.",e)}
if(!U)cv.style.display="none";
gc.addEventListener("webglcontextlost",e=>{e.preventDefault();U=null;cv.style.display="none"});
gc.addEventListener("webglcontextrestored",()=>{try{setup();cv.style.display="";fit()}catch(e){U=null}});

/* ---- Schwebende Objekte: g = Größe, w = Winkel auf der Bahn, v = Drehtempo ---- */
const [f1,f2,f3]=KURS.obj;
const OBJ=[["volleyball",.185,0,1],[f1,.19,1.05,-.7],["flask",.215,2.09,.6],[f2,.20,3.14,-.5],["molecule",.21,4.19,.8],[f3,.20,5.24,-.6]].map(([k,g,w,v],i)=>({k,g,w,v,i}));
const add=k=>{const m=new Image();m.src=base+k+".webp";m.alt="";m.decoding="async";m.draggable=false;m.onload=()=>fit();box.appendChild(m);return m};
for(const o of OBJ)o.el=add(o.k);
const piano=add("piano");piano.className="mitte";
/* ---- Kopfkontur, Myzel, Pilze ---- */
const HEAD="M322 1240C334 1130 330 1050 286 968C214 896 112 806 76 646C30 430 116 196 322 96C510 8 752 40 858 190C904 262 914 326 910 392C908 424 902 440 906 462C920 520 962 572 984 618C996 646 976 664 940 668C924 680 930 700 942 716C962 730 958 752 936 762C958 772 954 800 930 808C914 822 924 846 930 872C934 926 894 964 834 964C762 960 704 942 652 926C626 990 644 1110 684 1240",FEIN="M386 1061C389 1060 395 1061 402 1059C409 1056 419 1047 428 1045C436 1042 444 1044 453 1043C461 1043 471 1042 478 1042C486 1042 491 1044 498 1045C506 1047 519 1051 523 1052M415 1035C416 1031 415 1022 416 1013C418 1004 424 990 425 981C427 973 425 968 426 962C427 956 431 951 434 945C436 939 439 930 441 927M437 1005C438 1001 437 987 439 979C441 971 447 963 450 956C452 949 453 943 456 937C459 931 465 924 467 922M450 975C453 972 458 964 464 958C470 953 481 949 487 943C493 938 494 934 498 926C503 918 509 905 513 898C517 891 520 890 524 883C527 875 531 859 532 855M455 936C451 936 443 938 435 936C427 935 414 931 406 927C398 923 392 916 385 911C377 906 368 902 362 896C357 891 353 885 349 880C345 874 338 866 336 863M462 856C459 855 450 851 441 849C432 847 419 846 408 845C398 845 385 845 380 844M449 759C446 756 434 746 429 741C424 735 424 731 419 726C415 722 406 716 403 713M450 721C451 718 455 709 459 704C463 699 467 695 474 691C481 686 492 681 500 676C508 672 519 668 523 666M436 680C431 679 414 675 405 674C395 673 386 673 379 671C371 670 363 665 360 663M416 597C411 595 396 587 387 584C378 581 372 580 363 578C353 575 341 569 331 568C321 567 309 570 304 570M403 557C405 553 409 539 413 532C417 525 420 521 424 516C429 511 435 505 439 500C442 494 443 490 446 484C450 478 457 468 460 465M368 493C370 488 377 475 380 467C384 459 387 450 391 444C395 438 401 434 403 432M348 457C349 452 351 436 354 427C356 418 361 412 363 405C365 397 365 390 366 382C367 374 367 362 369 355C372 348 377 342 379 340M326 420C330 417 341 408 349 404C357 400 366 396 375 394C384 392 395 392 403 392C411 393 420 394 424 395M319 359C320 356 322 347 326 341C331 334 341 325 345 319C349 312 350 303 351 300M307 321C312 319 330 313 338 308C346 303 350 297 356 293C362 288 369 284 375 281C382 278 388 276 393 272C398 269 398 266 404 260C409 254 422 240 426 236M403 1091C402 1087 401 1071 399 1063C397 1055 394 1049 390 1044C387 1039 384 1038 378 1033C373 1028 361 1017 358 1013M427 1065C430 1061 437 1051 442 1043C446 1036 450 1026 455 1018C460 1011 468 1007 472 999C476 991 480 975 482 970M459 1029C456 1027 447 1023 438 1020C430 1016 417 1011 409 1008C402 1005 399 1004 394 1002C388 1001 380 1000 377 1000M467 991C463 990 451 988 443 985C436 983 428 980 423 976C417 972 414 966 409 962C405 959 402 957 395 953C389 950 379 943 369 940C359 937 342 935 336 934M468 941C472 938 485 929 493 925C500 922 508 923 515 921C521 918 528 913 534 908C540 902 545 893 550 888C556 882 566 877 569 875M473 901C471 897 461 884 458 877C454 869 453 865 451 858C449 851 445 840 444 836M482 824C479 821 471 812 466 806C461 801 458 796 453 792C448 788 441 785 437 781C432 777 428 770 424 766C420 761 416 758 413 753C410 748 406 738 405 735M476 739C481 736 499 730 507 725C516 721 521 720 527 714C533 708 538 698 543 691C549 684 557 674 560 671M491 669C489 667 483 661 481 656C479 651 479 644 476 638C474 632 470 625 468 617C465 610 461 601 459 595C458 588 458 583 457 578C455 572 451 564 450 561M499 633C503 632 512 628 520 627C529 626 542 628 550 628C558 627 559 625 568 624C576 624 595 625 601 625M508 594C512 591 526 582 533 577C539 573 539 571 546 568C554 565 570 561 578 559C586 557 591 556 593 556M541 531C545 528 558 520 566 516C574 511 582 506 589 505C596 503 602 504 609 505C616 505 625 507 633 509C642 511 652 513 659 515C666 516 672 517 675 517M583 464C587 464 602 463 609 462C617 462 621 459 629 460C638 460 651 463 661 466C671 470 680 474 687 481C695 487 701 497 706 503C712 509 718 513 720 515M596 429C601 427 618 420 626 416C634 412 639 411 644 407C649 403 652 399 656 393C659 386 663 377 665 368C667 360 666 345 667 341M616 402C614 400 612 391 606 385C600 379 590 372 582 368C573 363 565 361 557 358C549 356 537 356 534 355M650 300C647 297 635 287 630 281C624 274 622 266 619 260C616 254 616 251 612 244C609 237 602 224 598 217C594 210 591 205 590 203M642 277C643 274 648 267 651 260C655 253 658 242 662 234C665 227 669 220 673 215C677 209 682 207 685 203C689 198 694 191 695 188M627 247C623 246 612 245 604 246C595 246 583 250 576 250C568 250 567 249 559 247C552 244 536 236 531 234M618 226C613 226 594 223 586 222C578 220 577 219 571 216C564 213 555 208 546 204C538 200 528 194 519 192C510 190 501 191 494 192C487 194 478 198 475 199M357 1039C355 1035 350 1023 347 1014C344 1005 342 993 339 984C335 974 328 961 326 957M424 982C429 979 445 971 454 965C462 960 468 954 474 947C480 941 486 931 492 925C498 920 501 920 508 915C514 910 525 901 532 894C539 887 547 876 550 873M438 917C434 914 421 904 415 898C408 891 404 883 399 879C394 874 391 874 384 871C377 868 365 864 357 863C350 861 342 861 339 861M440 878C436 874 423 861 417 855C410 849 406 846 400 843C394 840 386 839 378 835C371 830 357 819 353 816M454 848C451 844 441 830 437 823C432 816 431 812 430 805C429 797 429 786 431 778C433 769 436 763 440 755C445 747 456 733 459 728M462 821C465 821 473 822 479 825C486 827 496 831 502 835C508 839 511 844 515 848C519 853 523 855 527 862C532 868 536 881 541 887C545 894 554 899 557 901M474 787C471 782 461 765 458 757C455 749 458 748 457 740C456 731 452 712 452 707M522 690C528 688 544 683 554 678C564 674 574 669 582 662C590 655 596 644 603 637C610 630 616 624 623 620C629 615 640 611 643 609M542 651C547 653 561 655 569 659C576 663 581 669 588 674C595 679 605 686 609 689M568 620C571 620 581 619 589 620C598 621 609 622 619 624C628 625 638 626 648 629C658 631 674 636 679 637M599 587C597 583 591 569 585 561C580 553 572 545 566 539C560 532 554 525 548 520C543 515 534 511 531 509M657 532C656 528 651 515 649 507C648 499 647 492 646 482C645 472 644 454 643 449M724 483C729 481 744 475 750 471C757 468 759 468 765 464C770 460 777 456 783 450C789 444 792 434 800 428C807 421 819 417 829 412C838 408 853 403 858 401M740 450C741 445 743 427 744 417C746 408 748 400 748 393C749 385 746 382 747 374C748 365 755 353 756 343C758 334 755 320 755 316M777 401C776 398 773 393 772 385C771 377 769 362 768 354C768 346 768 338 767 335M422 1005C425 1004 430 1003 439 1002C447 1002 464 1003 472 1001C481 1000 482 997 489 994C496 991 506 988 514 983C523 978 536 969 540 966M437 958C439 953 445 939 447 929C449 919 450 908 449 899C448 891 444 885 441 878C438 870 433 862 431 854C429 847 430 835 430 831M440 922C440 917 439 901 440 893C441 886 444 881 447 875C451 870 455 864 459 859C464 855 468 853 473 850C478 847 484 844 490 841C496 837 505 829 508 827M446 883C443 882 436 877 431 873C426 870 420 868 414 861C409 854 403 842 399 832C395 822 393 811 390 802C386 794 381 788 377 781C373 775 366 767 364 764M448 838C449 834 454 823 456 814C457 804 455 790 455 780C455 770 456 763 456 754C455 744 452 735 452 725C451 715 453 698 453 693M442 809C444 806 451 797 455 792C458 786 456 782 460 776C465 769 479 757 482 753M435 764C438 760 443 750 449 743C456 735 467 728 474 720C481 712 484 704 490 697C497 690 510 681 514 677M430 726C427 721 416 706 412 698C407 690 406 684 404 677C401 670 402 663 397 656C392 649 381 642 375 635C369 628 362 616 360 612M406 710C402 709 392 710 385 709C379 707 374 703 368 701C363 699 355 698 352 698M374 690C371 691 359 695 353 698C347 700 344 700 337 704C331 708 323 716 316 722C310 729 302 741 299 744M347 668C348 663 349 650 353 642C356 633 364 621 369 614C373 608 376 607 381 604C387 600 397 596 400 595M321 646C319 642 310 631 306 625C302 619 303 614 299 609C295 604 287 598 281 593C275 587 268 582 264 577C259 572 256 563 254 561M273 607C270 607 262 607 255 606C247 606 238 604 230 603C222 603 210 604 206 604M246 580C241 580 226 580 218 582C210 584 205 590 198 592C191 595 184 595 177 598C169 602 160 608 152 614C144 619 133 627 129 630M218 561C214 559 202 553 196 549C189 545 185 540 176 537C168 534 155 534 145 531C136 527 123 519 119 517M204 502C204 499 202 489 201 480C201 471 200 459 199 449C199 439 199 429 198 419C197 409 193 400 193 391C193 382 195 369 196 364M189 474C185 473 170 468 160 467C151 467 139 468 131 470C124 471 122 475 114 478C106 481 91 483 82 488C74 492 68 498 61 504C54 510 45 520 42 523M92 1172C88 1171 74 1170 66 1168C58 1166 51 1162 44 1160C37 1157 30 1154 23 1151C16 1148 11 1144 3 1142C-4 1139 -18 1137 -22 1136M207 1172C209 1170 213 1164 218 1160C222 1156 228 1153 235 1150C242 1147 250 1144 259 1143C267 1142 277 1142 287 1142C296 1142 310 1142 315 1142M135 1172C138 1171 150 1167 156 1164C163 1160 167 1157 174 1153C180 1150 187 1147 194 1144C201 1142 208 1138 216 1137C224 1135 239 1135 244 1134M102 1172C105 1170 114 1165 119 1161C123 1158 128 1154 131 1150C135 1146 137 1142 142 1138C146 1134 153 1131 157 1127C161 1123 165 1117 166 1115M149 1172C150 1170 151 1163 154 1159C156 1155 160 1151 162 1147C165 1143 165 1138 169 1134C173 1131 183 1128 188 1125C193 1121 196 1114 198 1112M173 1172C177 1171 191 1169 199 1167C206 1165 211 1160 218 1158C225 1155 232 1152 240 1149C248 1147 258 1147 266 1145C274 1143 286 1139 290 1138M159 1172C161 1170 164 1163 169 1160C173 1156 181 1153 187 1150C192 1146 196 1142 200 1139C205 1135 208 1131 214 1127C219 1124 230 1119 233 1118M201 1172C205 1171 216 1167 225 1165C234 1164 244 1164 252 1163C261 1161 268 1158 276 1156C285 1154 293 1152 301 1150C309 1148 321 1144 325 1143M184 1172C188 1171 202 1169 211 1168C220 1168 230 1169 239 1169C248 1169 257 1168 267 1167C276 1167 286 1167 294 1165C303 1164 314 1159 318 1158M116 1172C116 1170 119 1163 118 1159C117 1155 111 1151 110 1147C109 1142 112 1138 114 1134C115 1129 118 1125 120 1121C122 1117 124 1110 124 1108M148 1172C145 1170 138 1165 131 1162C124 1159 113 1158 107 1155C100 1152 98 1147 92 1144C87 1140 81 1137 75 1134C68 1131 59 1126 55 1124",HAUPT=["M150 1172C158 1170 182 1163 196 1159C211 1155 222 1153 237 1149C252 1145 273 1138 288 1133C304 1128 319 1124 330 1117C341 1110 343 1101 353 1091C362 1082 375 1070 386 1061C396 1051 407 1044 415 1035C424 1026 431 1015 437 1005C443 995 448 986 450 975C453 963 455 949 455 936C455 923 451 909 452 896C453 882 460 868 462 856C464 844 465 834 464 824C462 813 455 804 453 793C450 782 450 771 449 759C449 747 452 734 450 721C447 707 441 694 436 680C431 666 425 649 422 635C419 622 419 610 416 597C413 584 408 568 403 557C398 546 393 540 387 529C381 518 374 505 368 493C361 481 355 469 348 457C341 445 330 432 326 420C322 408 327 395 326 385C325 374 322 369 319 359C316 348 310 333 307 321C303 310 301 295 300 290","M150 1172C158 1171 181 1165 198 1164C214 1162 232 1165 247 1163C262 1162 274 1157 289 1154C304 1152 325 1155 339 1150C353 1144 362 1131 372 1122C383 1112 393 1101 403 1091C412 1082 418 1075 427 1065C437 1054 453 1041 459 1029C466 1016 465 1006 467 991C468 977 467 956 468 941C469 926 472 915 473 901C475 888 474 872 475 859C477 847 482 837 482 824C482 812 475 799 474 785C473 770 476 753 476 739C476 724 473 708 475 697C477 685 487 680 491 669C495 659 496 646 499 633C502 621 504 607 508 594C512 582 518 568 524 557C529 547 535 541 541 531C547 520 554 506 561 495C568 484 577 475 583 464C589 453 590 440 596 429C601 419 611 414 616 402C621 391 623 373 627 362C630 350 634 343 637 333C641 322 650 309 650 300C651 291 646 286 642 277C638 268 631 255 627 247C623 238 621 234 618 226C615 219 611 204 610 200","M150 1172C155 1169 170 1162 183 1157C196 1152 216 1147 229 1141C241 1134 247 1124 260 1117C272 1109 291 1104 303 1097C315 1090 323 1084 332 1074C341 1064 348 1050 357 1039C366 1028 375 1018 386 1009C398 999 417 991 424 982C431 972 424 961 426 950C428 939 436 929 438 917C440 905 437 890 440 878C442 867 450 858 454 848C458 838 459 831 462 821C465 811 472 798 474 787C476 776 472 765 476 753C479 742 486 728 494 717C502 707 514 701 522 690C530 679 535 663 542 651C550 639 558 630 568 620C577 609 588 596 599 587C609 578 622 573 632 564C641 555 647 541 657 532C668 522 683 514 694 506C705 498 717 492 724 483C732 473 734 459 740 450C747 442 756 441 762 433C768 424 770 410 777 401C783 392 796 384 800 380","M150 1172C155 1171 169 1168 181 1164C192 1160 208 1152 220 1147C232 1143 242 1143 252 1139C262 1136 270 1132 281 1127C292 1121 307 1113 318 1106C329 1100 335 1093 346 1087C358 1080 375 1073 386 1066C398 1059 410 1055 416 1045C422 1035 419 1019 422 1005C426 990 434 972 437 958C440 945 439 935 440 922C441 910 444 897 446 883C447 869 448 850 448 838C447 826 444 821 442 809C440 797 437 778 435 764C433 750 435 735 430 726C425 717 415 716 406 710C397 704 384 696 374 690C364 683 356 675 347 668C338 661 330 652 321 646C312 640 301 638 292 632C284 625 280 616 273 607C265 599 255 588 246 580C237 572 223 570 218 561C212 552 213 537 211 527C208 518 208 511 204 502C201 493 193 484 189 474C185 464 182 446 180 440"];
const kopf=document.createElement("div");kopf.className="kopf";
kopf.innerHTML=`<svg viewBox="0 0 1000 1240" aria-hidden="true"><path class="neon" d="${HEAD}"/><path class="fein" d="${FEIN}"/>${HAUPT.map(d=>`<path class="faden" d="${d}"/>`).join("")}${HAUPT.map(d=>`<path class="impuls" pathLength="100" d="${d}"/>`).join("")}</svg>`;box.appendChild(kopf);
const IMP=[...kopf.querySelectorAll(".impuls")],pilze=add("pilze");pilze.className="pilze";
let W=0,H=0,S=0,cx=0,cy=0,rx=0,ry=0,zt=0,zb=0,F=0,breit=false;
/* Freie Fläche zwischen Begrüßung und Karte: dort kreisen die Objekte, egal wie hoch der Bildschirm ist. */
function zone(){const p=document.querySelector(".hero h1+p"),f=document.querySelector(".hero .foot");if(!p||!f||scrollY>4)return false;
 const a=p.getBoundingClientRect().bottom,b=f.getBoundingClientRect().top;if(b-a<120||(Math.abs(a-zt)<8&&Math.abs(b-zb)<8))return false;zt=a;zb=b;return true}
/* Beim Üben (Fokus) gehört die Mitte dem Wort: Objekte an den Rand, Flügel weg, Himmel gedimmt (CSS). */
const quiet=()=>!document.querySelector(".hero")&&!document.querySelector(".look");
/* Breite ohne Bildlaufleiste, sonst liegen Neonschein (Canvas) und Linie (SVG) nebeneinander. */
const breite=()=>box.clientWidth||D.clientWidth;
/* Rechenauflösung des Himmels; sinkt von selbst, wenn das Gerät nicht mitkommt (siehe loop). */
let fein=innerWidth>1080?900:560,lahm=0;
function rand(){const h=document.querySelector(".hero h1");if(!h)return hr;const g=document.createRange();g.selectNodeContents(h);return hr=g.getBoundingClientRect().right}
let hr=0;
function fit(){W=breite();H=box.clientHeight||innerHeight;zone();const a=zt||H*.24,b=zb||H*.735,Z=b-a;
 // Der Kopf steht auf der Karte und darf bis hinter die Begrüßung ragen; sein Hals verschwindet unten.
 // Breiter Bildschirm: groß in der Mitte auf der Karte, neben der Begrüßung; beim Üben (F→1) gleitet er
 // rechts neben die Spalte und macht der Übung Platz.
 const frei=W/2-290;breit=frei>250;let hw,hh,hx,hy,fuss=b;
 if(breit){const h1=Math.min((b-46)/.9,900),w1=h1/1.24,m=Math.min(Math.max(W/2+60,rand()+w1*.30),W/2+300,W-w1*.5),x1=m-w1*.515,y1=b-h1*.945;
  const w2=Math.min(frei*.98,(H-150)/1.18,640),h2=w2*1.24,x2=W-frei/2-w2*.52,f2=H-(document.getElementById("nav")?.offsetHeight||62),y2=f2-h2*.945,e=F*F*(3-2*F),l=(p,q)=>p+(q-p)*e;
  hw=l(w1,w2);hh=l(h1,h2);hx=l(x1,x2);hy=l(y1,y2);fuss=l(b,f2)}
 else{hh=Math.min(Math.max(Z*1.09,Math.min(300,H*.42)),W*1.24,760);hw=hh/1.24;hx=W/2-hw*.515;hy=b-hh*.945}
 S=hw;
 cx=hx+hw*.482;cy=hy+hh*.325;rx=Math.min(hw*.47,W*.44);ry=hh*.238;
 kopf.style.cssText=`left:${hx}px;top:${hy}px;width:${hw}px;height:${hh}px`;pilze.style.width=hw*.375+"px";pilze.style.transform=`translate(${(hx+hw*.15).toFixed(1)}px,${(fuss+hh*.012).toFixed(1)}px) translate(-50%,-100%)`;
 for(const o of OBJ)o.el.style.width=o.g*S*Math.sqrt((o.el.naturalWidth||1)/(o.el.naturalHeight||1))+"px";piano.style.width=.33*S+"px";
 if(U){const q=Math.min(.75,fein/Math.max(W,1)),qw=Math.max(2,W*q|0),qh=Math.max(2,H*q|0);if(cv.width!==qw||cv.height!==qh){cv.width=gc.width=qw;cv.height=gc.height=qh}gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.r,cv.width,cv.height);const e=cv.width/W;gl.uniform2f(U.ce,cx*e,cv.height-cy*e);gl.uniform1f(U.u,hw*e*.47);gl.uniform4f(U.hd,hx*e,cv.height-(hy+hh)*e,hw*e,hh*e)}}
const put=(el,x,y,s,r,z,b)=>{el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;if(el._z!==z)el.style.zIndex=el._z=z;b=b.toFixed(2);if(el._b!==b)el.style.filter=`brightness(${el._b=b})`};
function draw(t){const R=breit?0:F;
 if(U){gl.uniform1f(U.t,t+20);gl.drawArrays(gl.TRIANGLES,0,3);c2.drawImage(gc,0,0)}
 for(const o of OBJ){const a=o.w+t*.045+.25,dz=Math.sin(a+.5),s=.9+.17*dz;
  put(o.el,cx+Math.cos(a)*(rx+(W*.5-rx)*R)+Math.sin(t*.31+o.i*2)*6,cy+(H*.47-cy)*R+Math.sin(a)*(ry+(H*.42-ry)*R)+Math.sin(t*.43+o.i*1.7)*9,s*(1-.15*R),Math.sin(t*.16*o.v+o.i)*24,dz>0?3:1,.86+.14*dz)}
 IMP.forEach((p,i)=>{p.style.strokeDashoffset=(112-(t*(9+i*1.7)+i*31)%124).toFixed(1)});
 put(piano,cx+Math.sin(t*.23)*9,cy+Math.sin(t*.37)*11,1+.03*Math.sin(t*.29),Math.sin(t*.19)*9,2,1)}
let on=false,last=0,T=0,chk=0;
const visible=()=>D.dataset.scene==="galaxie"&&!document.hidden&&parseFloat(D.style.getPropertyValue("--dim")||0)<.9;
function loop(n){if(!on)return;requestAnimationFrame(loop);if(n-last<30)return;const dt=Math.min(.1,(n-last)/1e3);last=n;if(!visible()){on=false;return}T+=dt;const q=quiet()?1:0,f0=F;F+=(q-F)*Math.min(1,dt*3.2);if(Math.abs(q-F)<.002)F=q;
 let neu=breit&&F!==f0;if(n-chk>700){chk=n;if(breite()!==W||(!q&&zone()))neu=true}
 lahm=lahm*.96+dt*.04;if(T>4&&lahm>.06&&fein>300){fein*=.75;lahm=.03;neu=true}
 if(neu)fit();box.classList.toggle("ruhig",!!q&&!breit);draw(T)}
function wake(){if(!on&&visible()){if(W!==breite()||!W)fit();on=true;last=performance.now();draw(T);requestAnimationFrame(loop)}}
addEventListener("resize",()=>{if(breite()!==W||Math.abs(innerHeight-H)>140){fit();if(visible())draw(T)}});
document.addEventListener("visibilitychange",wake);
new MutationObserver(wake).observe(D,{attributes:true,attributeFilter:["data-scene","style"]});
window.__gx={draw:t=>{on=false;fit();T=t;draw(t)}};
fit();wake();
})();
