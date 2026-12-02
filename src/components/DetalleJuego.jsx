import { useState, useEffect } from 'react'
import './DetalleJuego.css'

const IMAGEN_RESPALDO =
  'https://borderlands.2k.com/borderlands-4/'

const DETALLES_POR_ID = {
  101: {
    etiqueta: 'ACCIÓN',
    descripcion:
      'Grand Theft Auto VI te lleva de regreso al estado de Leonida, hogar de las calles empapadas de neón de Vice City y más allá, en la evolución más grande e inmersiva de la serie Grand Theft Auto hasta la fecha.',
    galeria: [
      'https://imgs.search.brave.com/m-fBFhQiMjtab5ne814nB6iX-bmjol-fAeZ-bCm--3k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z3RhYmFzZS5jb20v/aW1hZ2VzL2pjaC1v/cHRpbWl6ZS9uZy9p/Z2FsbGVyeV9ndGEt/Ni1hcnR3b3Jrc19n/dGEtNi1maXJzdC1v/ZmZpY2lhbC1hcnR3/b3JrLTU0MC5hdmlm',
      'https://imgs.search.brave.com/RPdhXhxZarfyoyO0shqIlzS9KOwZLP2EPrQPoq6wKDk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yb2Nr/c3RhcmFjdHUuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI2/LzEwL0dyYW5kLVRo/ZWZ0LUF1dG8tVkkt/SW1hZ2VzLW9mZmlj/aWVsbGVzLUltYWdl/LTE0OC0yNTYwcC14/LTE0NDBwLUJydXQt/UGljdHVyZS1ieS1H/YW1lcy1SYWRhci53/ZWJw',
      'https://imgs.search.brave.com/J9KCZJ6SPraQyORhdM5bHYW_qQCVWtfQyCFOIj45-E0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmd1/aW0uY28udWsvaW1n/L21lZGlhLzUzYWMz/ZWIyY2I2ZGM5MDAx/YWRhM2JhOTE2ZDk5/ODU4OTQxNTk3NWUv/MF8xXzI1OTZfMTQ2/MC9tYXN0ZXIvMjU5/Ni5qcGc_d2lkdGg9/NDY1JmRwcj0xJnM9/bm9uZSZjcm9wPW5v/bmU',
      'https://imgs.search.brave.com/Vvm9Mcb3egunLr2fyqkWckH68akT3UaL7Ua7z64Xagw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L1lC/eFJyWURqSnFUV1dy/anhkSldMZUUuanBn',
      'https://imgs.search.brave.com/aPt5_QtmOsx3exfKds-FWpkABt38DREollseIm4Nv_Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yb2Nr/c3RhcmFjdHUuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI2/LzExL0dyYW5kLVRo/ZWZ0LUF1dG8tVkkt/SW1hZ2VzLW9mZmlj/aWVsbGVzLUltYWdl/LTE4Ny0yNTYwcC14/LTE0NDBwLVF1YWxp/dGUtNzUtUGljdHVy/ZS1ieS1Sb2Nrc3Rh/ci1HYW1lcy53ZWJw',
      'https://imgs.search.brave.com/Ef3AoLRhL3IhM8rk5D4--LX4pSktCT5Z0HU55ffZ5QI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z3RhYmFzZS5jb20v/aW1hZ2VzL2pjaC1v/cHRpbWl6ZS9uZy9p/bWFnZXNfZ3RhLTZf/c2VjdGlvbnNfZ3Rh/LTYtYmFubmVyLW9m/ZmljaWFsLmF2aWY',
    ],
  },
  102: {
    etiqueta: 'ARPG',
    descripcion:
      'En Borderlands 4, juegas como un Cazador de Bóvedas: un mercenario rudo en busca de Bóvedas alienígenas, empuñando armas salvajes y habilidades devastadoras. Cada clase de Vault Hunter ofrece un estilo de juego único que te otorga una de tres habilidades distintivas llamadas Habilidades de acción.',
    galeria: [
      'https://imgs.search.brave.com/5lFUt8Qh7qx7ewSxxlz4PRrHET2W_ICGRdl8Udw22DI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMtcHJkLmlnbmlt/Z3MuY29tLzIwMjUv/MDYvMTYvYm9yZGVy/bGFuZHM0bmV3LTE3/NTAxMTMzNzY3MDIu/anBnP2Nyb3A9MTox/LHNtYXJ0JmZvcm1h/dD1qcGcmYXV0bz13/ZWJwJnF1YWxpdHk9/ODA',
      'https://imgs.search.brave.com/tcBtxFhREXTHCrRhSKv4gHFrQePjxwxD_q89Zxuxi-E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDE1NzQ1/MjEwLnBuZw',
      'https://imgs.search.brave.com/bspr8kQqKvCgYOMyTQ6emPqyaeFtJd-wsLg6zLh-sYg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4x/LmVwaWNnYW1lcy5j/b20vc3B0LWFzc2V0/cy8yMGQ5ODlmYzA3/YTQ0N2IyYWYzYzU5/ZTRmZDVmNDljNy9i/b3JkZXJsYW5kcy00/LXFnMWw4LnBuZz9y/ZXNpemU9MSZ3PTEy/ODAmaD03MjAmcXVh/bGl0eT1tZWRpdW0',
      'https://imgs.search.brave.com/0RmbTpiDsbQm1l5AdZ3sdgW5MrgDoKm5YseCKA4be-s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4x/LmVwaWNnYW1lcy5j/b20vc3B0LWFzc2V0/cy8yMGQ5ODlmYzA3/YTQ0N2IyYWYzYzU5/ZTRmZDVmNDljNy9i/b3JkZXJsYW5kcy00/LWNtOXBpLnBuZz9y/ZXNpemU9MSZ3PTEy/ODAmaD03MjAmcXVh/bGl0eT1tZWRpdW0',
      'https://imgs.search.brave.com/4GFsgvuepu_E6a8X2LOJ3ReQBKiALlUeTYjxl0ROI8I/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuMmsuY29tLzFh/Nm5nZjk4NTc2Yy9o/WnlObVJzbEczdXpF/U1d6SXhQbjgvOGM2/ZGQ1NzRkMmQ5NmNm/ZmQ3NDAxZDQ3NGUy/ZjUyMTYvQkw0X0JQ/MV9Db3NtZXRpY3Nf/U29sb18yLmpwZw',
      'https://imgs.search.brave.com/sfNsUA6UcR_c8_Ww-TvEU_Fb4UzYZtuZW1Q4jgykw2E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4x/LmVwaWNnYW1lcy5j/b20vc3B0LWFzc2V0/cy8yMGQ5ODlmYzA3/YTQ0N2IyYWYzYzU5/ZTRmZDVmNDljNy9i/b3JkZXJsYW5kcy00/LWJxYmgzLnBuZz9y/ZXNpemU9MSZ3PTEy/ODAmaD03MjAmcXVh/bGl0eT1tZWRpdW0',
    ],
  },
  103: {
    etiqueta: 'PELEA',
    descripcion:
      'Enfréntate en combates explosivos a alta velocidad, domina transformaciones icónicas y desata técnicas definitivas en arenas destructibles llenas de energía.',
    galeria: [
      'https://imgs.search.brave.com/yZfazt6LM-aHqtxpIUCoFG-llTPTlAR034eIRFnN8gE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuYmFuZGFpbmFt/Y29lbnQuZXUvaGln/aC9kcmFnb24tYmFs/bC9kcmFnb24tYmFs/bC1zcGFya2luZy16/ZXJvLzAxLW5ld3Mv/ZGJzel8yX2Fubml2/ZXJzYXJ5L0RCU1pf/S2V5X2FydF90aHVt/Ym5haWwucG5n',
      'https://imgs.search.brave.com/IIpO3WUMK1zWrpHePmvFCChi68_l50WmAouzpRMar9A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZS5hcGkucGxheXN0/YXRpb24uY29tL3Z1/bGNhbi9hcC9ybmQv/MjAyNjA3LzA4MDkv/MjEwYjhiMDc5ZjIw/MDM1OWU0NTdkM2E2/MWQzZmNiNjljMGUy/MzQ0N2U5OTk2Yjhj/LnBuZw',
      'https://imgs.search.brave.com/9kNbZo8dvLKRBazSbB8JGTaW2KGJa4ugO4QkV7IOfxI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnl0/aW1nLmNvbS92aV93/ZWJwL25MbDNkLW1k/NlhjL21heHJlc2Rl/ZmF1bHQud2VicA',
      'https://imgs.search.brave.com/EaYL_ddcPUC7Ivve2RI8G1CJJLKhTKIO4xWLRiE03Ic/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/cmVkYnVsbC5jb20v/aW1hZ2VzL2NfY3Jv/cCx4XzI2OSx5XzAs/aF83MjAsd181NzYv/Y19maWxsLHdfNDUw/LGhfNjAwL3FfYXV0/byxmX2F1dG8vcmVk/YnVsbGNvbS8yMDE4/LzAxLzE2L2Q0NjFh/ZWRlLWNlYjYtNGZk/OC1iYWJhLWE3ZjVi/ZjcwM2M5OS9kcmFn/b24tYmFsbC1maWdo/dGVyeg',
      'https://imgs.search.brave.com/l1kSFZm-0Ob1OdP2KMT69bj3NmFfNezQ0bIpO6_kUGA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzFjLzU1/LzIxLzFjNTUyMTNk/YzY4YTU0MjJhMjdk/NGIyYjI2MTU3OTRi/LmpwZw',
      'https://imgs.search.brave.com/Y7fx_gKbw4mLOPKwQ_nLFTFVqxzrMsc6y8DCiWNu94k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/bGV0cy1zZWUteW91/ci1mYXZvcml0ZS1k/cmFnb25iYWxsLXBp/Y3MtdjAtZXNtcm9j/Yzg1bDNkMS5qcGVn/P3dpZHRoPTQwOTYm/Zm9ybWF0PXBqcGcm/YXV0bz13ZWJwJnM9/NTlhOTAwMmE1ODMy/ZDdhNzhiOGNmNTY5/N2Y2MTY3NjljMzU5/YjkxZQ',
    ],
  },
  104: {
    etiqueta: 'BATTLE ROYALE',
    descripcion:
      'Salta a la isla, recolecta armas y recursos, construye coberturas en segundos y compite hasta ser el último en pie junto a tu escuadrón o en solitario.',
    galeria: [
      'https://imgs.search.brave.com/2-yWbl_GILyZAeg7JWNbGiDv0ZfXWjoYnFly_hpS0ZQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC8zLzQv/Ny8xMTc0LTE5MjB4/MTA4MC1kZXNrdG9w/LWZ1bGwtaGQtZm9y/dG5pdGUtYmFja2dy/b3VuZC1pbWFnZS5q/cGc',
      'https://imgs.search.brave.com/CcsNTjb7ZNPEUD-L3ivM_24Nwk1Tfc0Q-HLLl9Y9uqs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4y/LnVucmVhbGVuZ2lu/ZS5jb20vZW4tZm4t/b2ctNDItMTAtYzFz/eC1lZ3MtbGF1bmNo/ZXItYmxhZGUtMjU2/MHgxNDQwLTI1NjB4/MTQ0MC0zMTlmZjgx/YjI3NGUuanBnP3Jl/c2l6ZT0xJnc9MTI4/MCZoPTcyMCZxdWFs/aXR5PW1lZGl1bQ',
      'https://imgs.search.brave.com/Dglo10qBRhpwICNa7RiloB8zhpjk3i5GUgACb3nH-hM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC84Lzkv/Yy84ODMxNS0yMDQ4/eDExNTItZGVza3Rv/cC1oZC1mb3J0bml0/ZS13YWxscGFwZXIt/cGhvdG8uanBn',
      'https://imgs.search.brave.com/0YYtX6X-tr5Ps1_juHE5Ejs1kVgGu7EfNqKB_rVZD-o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMwLmdhbWVyYW50/aW1hZ2VzLmNvbS93/b3JkcHJlc3Mvd3At/Y29udGVudC91cGxv/YWRzLzIwMjUvMDkv/Zm9ydG5pdGUtcHJl/c3MtaW1hZ2UtMS5q/cGc_cT01MCZmaXQ9/Y29udGFpbiZ3PTc1/MCZoPTQyMiZkcHI9/MS41',
      'https://imgs.search.brave.com/D40W_ynr2_ph7DwHU0mGGuhJa_zQytGpwW03Q-Pq8fM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC8xLzgv/OS8xMTc1LTE5MjB4/MTIwMC1kZXNrdG9w/LWhkLWZvcnRuaXRl/LWJhY2tncm91bmQt/cGhvdG8uanBn',
      'https://imgs.search.brave.com/229TVx6h7zJ1yiRw_58LB6MSfO5vu5dbuL--qsAtaqo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMwLmdhbWVyYW50/aW1hZ2VzLmNvbS93/b3JkcHJlc3Mvd3At/Y29udGVudC91cGxv/YWRzLzIwMjUvMDkv/Zm9ydG5pdGUtcHJl/c3MtaW1hZ2UtMy5q/cGc_cT01MCZmaXQ9/Y29udGFpbiZ3PTE2/NTAmaD05MjgmZHBy/PTEuNQ',
    ],
  },
  105: {
    etiqueta: 'DEPORTES',
    descripcion:
      'Combina fútbol arcade y conducción acrobática con turbos, saltos aéreos y partidos competitivos llenos de precisión y trabajo en equipo.',
    galeria: [
      'https://imgs.search.brave.com/8VZnQhZou6aQceqc9XNWECZu-KLyl70ZEhS5kdKPyWc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMxLmlnbmltZ3Mu/Y29tLzIwMTkvMDgv/MjYvcm9ja2V0LWxl/YWd1ZS0tLWJ1dHRv/bi1maW4tMTU2Njg1/MDYzMDIwOC5qcGc_/Y3JvcD0xOjEsc21h/cnQmZm9ybWF0PWpw/ZyZhdXRvPXdlYnAm/cXVhbGl0eT04MA',
      'https://imgs.search.brave.com/J99xBNfo0T49ODMPy_iGtOFwSmQmwluYxERrK-uzbOI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZS5hcGkucGxheXN0/YXRpb24uY29tL3Z1/bGNhbi9hcC9ybmQv/MjAyNjA2LzI2MjAv/ZWM2YTdhMWNkODEz/MzJkOWE3ZWMyODcw/ZDdhNjA2NWU4NGI1/NjlmYjYyMDkzN2Ux/LnBuZw',
      'https://imgs.search.brave.com/4FGVxzOa0-gkn8XRZpHjHTB3_l3ZB73R_CYmH1shVls/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMubmludGVuZG8u/Y29tL2ltYWdlL3Vw/bG9hZC9mX2F1dG8v/cV9hdXRvL2Rwcl8y/LjAvc3RvcmUvc29m/dHdhcmUvc3dpdGNo/LzcwMDEwMDAwMDAw/NDU3LzkzZDhjOTBk/ODRlODE1ZjkxNzdh/NTg3ZDA2OTM1MDRm/ODFkMTlmODVlZjli/ZjI0ODRhYzVhZDU0/NDc4YjM4NzY',
      'https://imgs.search.brave.com/j52h4kF_afhH1oWF1b0oeE0NW_zyES01ESgg6-we0dk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4x/LmVwaWNnYW1lcy5j/b20vb2ZmZXIvOTc3/M2FhMWFhNTRmNGY3/YjgwZTQ0YmVmMDQ5/ODZjZWEvRUdTX1Jv/Y2tldExlYWd1ZV9Q/c3lvbml4TExDX1Mx/XzI1NjB4MTQ0MC02/MzZlMmJlMTViYmY0/NjNhYmQwYzRkOTJm/Yjc4NzFhNT9yZXNp/emU9MSZ3PTg1NCZo/PTQ4MCZxdWFsaXR5/PW1lZGl1bQ',
      'https://imgs.search.brave.com/kcqvGV59goGmO6XoqstnMhZNISR-EMx00btP3wN_jhA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDEwNzI2/NDMxLmpwZw',
      'https://imgs.search.brave.com/gmTj2jx8TwmueNvBNAqBIGJjSdhRoQJlzKhVooG7cxs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzNiL2I1/L2E2LzNiYjVhNjVm/YzI0NDJlMTlmMTc0/YTkzZTFhNTNjNzM3/LmpwZw',
    ],
  },
  106: {
    etiqueta: 'SHOOTER',
    descripcion:
      'Vive enfrentamientos tácticos y de acción rápida con armamento moderno, rachas de bajas y modos multijugador intensos.',
    galeria: [
      'https://imgs.search.brave.com/i2dM3OSY2JYXu76EIkJO4abWkukLELUM_hMZl9EJicc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9lc3Bv/cnRzaW5zaWRlci5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MjUvMDQvQ2FsbC1v/Zi1EdXR5LUJsYWNr/LU9wcy02LVRpdGxl/LUltYWdlLWxhcmdl/LmpwZw',
      'https://imgs.search.brave.com/YNb-Qt4dvWnTNXgkda2Z9DVR9Dsg6SCaI73oCzimUaU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZGV4ZXJ0by5jb20v/Y2RuLWltYWdlL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIyLzA3/LzE1L2NvZC1ibzEt/MTAyNHg1NzYuanBn/P3dpZHRoPTEyMDAm/cXVhbGl0eT03NSZm/b3JtYXQ9YXV0bw',
      'https://imgs.search.brave.com/cXtcSKC_m6MI1HDq2yw5bSr3HHXti5bUfBP5c8YvnCI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC9jLzkv/Mi82MzM3LTM4NDB4/MjE2MC1kZXNrdG9w/LTRrLWNhbGwtb2Yt/ZHV0eS1iYWNrZ3Jv/dW5kLXBob3RvLmpw/Zw',
      'https://imgs.search.brave.com/6U3DvlvkW0FDOvn4brxG06wg89Is4TPQguY1PI8kdJc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZGV4ZXJ0by5jb20v/Y2RuLWltYWdlL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI1LzEx/LzE0L0JsYWNrLU9w/cy03LXJldmlldy0x/MDI0eDU3Ni5qcGc_/d2lkdGg9MTIwMCZx/dWFsaXR5PTc1JmZv/cm1hdD1hdXRv',
      'https://imgs.search.brave.com/0cOaOUJZazCtJZ_GFBXcJ5-OuZdjhxs_Bt-5gXDfZC0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZGV4ZXJ0by5jb20v/Y2RuLWltYWdlL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI0LzEy/LzEwL2NvZC1ibGFj/ay1vcHMtNi0xMDI0/eDU3Ni5qcGVnP3dp/ZHRoPTEyMDAmcXVh/bGl0eT03NSZmb3Jt/YXQ9YXV0bw',
      'https://imgs.search.brave.com/pWqc5-KtpFd7RktsN17oSsRsuRg4yYiCNX7_bkAO3jo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly80a3dh/bGxwYXBlcnMuY29t/L2ltYWdlcy93YWxs/cy90aHVtYnMvMjcx/MDEuanBn',
    ],
  },
}

const JUEGO_POR_DEFECTO = {
  id: 102,
  titulo: 'Borderlands 4',
  genero: 'ARPG',
  calificacion: 4,
  precio: 59.99,
  imagen: IMAGEN_RESPALDO,
}

export default function DetalleJuego({
  juego,
  onComprar,
  onVolverCatalogo,
}) {
  const juegoActual = juego || JUEGO_POR_DEFECTO
  const portadaBase = juegoActual.imagen || IMAGEN_RESPALDO
  const extra = DETALLES_POR_ID[juegoActual.id] || {}

  const etiqueta =
    extra.etiqueta ||
    juegoActual.genero ||
    (juegoActual.plataformas && juegoActual.plataformas[0]) ||
    'ARPG'

  const descripcion =
    extra.descripcion ||
    juegoActual.descripcion ||
    `En ${juegoActual.titulo}, sumérgete en una experiencia llena de acción, exploración y desafíos épicos. Domina nuevas habilidades, personaliza tu equipamiento y enfréntate a enemigos formidables mientras descubres todos los secretos de este universo.`

  const galeria = extra.galeria || [portadaBase, IMAGEN_RESPALDO]

  const [imagenActiva, setImagenActiva] = useState(portadaBase)

  useEffect(() => {
    setImagenActiva(portadaBase)
  }, [juegoActual.id, portadaBase])

  const manejarErrorImagen = (e) => {
    e.currentTarget.onerror = null
    e.currentTarget.src = IMAGEN_RESPALDO
  }

  const estrellas = juegoActual.calificacion || 4
  const precioFormateado = Number(juegoActual.precio ?? 0).toFixed(2)

  return (
    <div className="gz-detail">
      <div className="gz-detail__pixels" aria-hidden="true">
        <span className="dt-px dt-px-1"></span>
        <span className="dt-px dt-px-2"></span>
        <span className="dt-px dt-px-3"></span>
        <span className="dt-px dt-px-4"></span>
        <span className="dt-px dt-px-5"></span>
      </div>

      <div className="gz-detail__layout">
        {/* Columna 1: Portada principal */}
        <div className="gz-detail__cover-col">
          <div className="gz-detail__cover-wrap">
            <img
              src={imagenActiva}
              alt={juegoActual.titulo}
              onError={manejarErrorImagen}
            />
          </div>

          {onVolverCatalogo && (
            <button
              type="button"
              className="gz-detail__back-btn"
              onClick={onVolverCatalogo}
            >
              ← Volver al catálogo
            </button>
          )}
        </div>

        {/* Columna 2: Información, precio, botón comprar y descripción */}
        <section className="gz-detail__info-col">
          <h1 className="gz-detail__title">{juegoActual.titulo}</h1>

          <span className="gz-detail__badge">{etiqueta}</span>

          <div
            className="gz-detail__stars"
            aria-label={`Calificación ${estrellas} de 5`}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                className={n <= estrellas ? 'd-star-on' : 'd-star-off'}
              >
                ★
              </span>
            ))}
          </div>

          <p className="gz-detail__price">{precioFormateado} dolares</p>

          <button
            type="button"
            className="gz-detail__buy-btn"
            onClick={() => onComprar && onComprar(juegoActual)}
          >
            Comprar
          </button>

          <div className="gz-detail__desc-block">
            <h2>Descripción:</h2>
            <p>{descripcion}</p>
          </div>
        </section>

        {/* Columna 3: Galería lateral derecha */}
        <aside className="gz-detail__gallery-col">
          <h2 className="gz-detail__gallery-title">Galería</h2>

          <div className="gz-detail__gallery-grid">
            {galeria.map((imgUrl, index) => (
              <button
                key={`${juegoActual.id}-${index}`}
                type="button"
                className={`gz-gallery-thumb ${
                  imagenActiva === imgUrl ? 'is-selected' : ''
                }`}
                onClick={() => setImagenActiva(imgUrl)}
                aria-label={`Ver captura ${index + 1} de ${juegoActual.titulo}`}
              >
                <img
                  src={imgUrl}
                  alt={`${juegoActual.titulo} captura ${index + 1}`}
                  loading="lazy"
                  onError={manejarErrorImagen}
                />
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}