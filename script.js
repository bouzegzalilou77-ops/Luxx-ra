.fiche[open]{animation:ficheIn .55s cubic-bezier(.19,1,.22,1) both}
@keyframes ficheIn{from{opacity:0;transform:translateY(34px) scale(.97)}to{opacity:1;transform:none}}
.fiche::backdrop{background:rgba(0,0,0,.78);backdrop-filter:blur(6px);animation:backIn .4s ease both}
@keyframes backIn{from{opacity:0}to{opacity:1}}
.size-btn{transition:transform .25s,background .25s,color .25s,border-color .25s!important}
.size-btn:hover{border-color:#f4f1eb;transform:translateY(-2px)}
.size-btn.active{transform:scale(1.06)}
.fiche input,.fiche select{transition:border-color .3s,box-shadow .3s}
.fiche input:focus,.fiche select:focus{outline:none;border-color:#f4f1eb;box-shadow:0 0 0 3px rgba(244,241,235,.12)}
.fiche button{transition:transform .3s cubic-bezier(.19,1,.22,1),background .3s,color .3s,border-color .3s,box-shadow .3s}
.fiche button:hover{transform:translateY(-2px);border-color:#f4f1eb}
.fiche button:active{transform:scale(.98)}
#f-ok:hover{background:#fff;box-shadow:0 10px 28px rgba(255,255,255,.18)}
.fiche .f-x:hover{transform:rotate(90deg)}
.f-zoom img{transition:transform .6s cubic-bezier(.19,1,.22,1),opacity .35s}
.f-thumbs img{opacity:.7;transition:transform .3s,border-color .3s,opacity .3s}
.f-thumbs img:hover{opacity:1;transform:translateY(-3px);border-color:#f4f1eb}

/* Coins arrondis, style moderne */
.fiche{border-radius:24px;border-color:#2a2a2a;box-shadow:0 30px 80px rgba(0,0,0,.6)}
.f-zoom{border-radius:18px}
.f-thumbs img{border-radius:12px}
.fiche input,.fiche select,.fiche button{border-radius:14px}
.size-btn{border-radius:999px!important}
.fiche .f-x{border-radius:50%}
#f-ok{border-radius:999px}
.product-photo{border-radius:20px}
.buy select{border-radius:14px}
.outline-button{border-radius:999px}
