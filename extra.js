(()=>{
// EDIT DATES HERE: [name, start, end, note]. Times are UTC.
const EVENTS={
'Steam sales':[
['Winter Sale','2026-12-17T18:00Z','2027-01-04T18:00Z'],
['Spring Sale','2027-03-18T17:00Z','2027-03-25T17:00Z'],
['Summer Sale','2027-06-24T17:00Z','2027-07-08T17:00Z']],
'Overwatch':[
['Winter Wonderland','2026-12-08T19:00Z','2027-01-04T19:00Z','Time is approximate'],
['Season 6: Chasing Shadows','2026-12-08T19:00Z','2027-02-16T19:00Z','End date not confirmed']]};
const APPS={Instagram:'instagram',Telegram:'telegram',Facebook:'facebook','X (Twitter)':'twitter',WhatsApp:'whatsapp',Messenger:'facebook-messenger',Roblox:'roblox'};
const el=(tag,cls,text,to)=>{const e=document.createElement(tag);e.className=cls||'';e.textContent=text||'';if(to)to.append(e);return e};
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const left=ms=>{const s=Math.max(0,ms/1000|0);return (s/86400|0)+'d '+(s/3600%24|0)+'h '+(s/60%60|0)+'m '+s%60+'s'};
document.head.insertAdjacentHTML('beforeend','<style>.go{padding-right:100px!important;min-height:76px}.ico{position:absolute;right:38px;top:50%;width:44px;height:44px;margin-top:-22px;pointer-events:none}.mini{width:22px;height:22px;vertical-align:middle;margin-left:8px;float:right}#time p.chip{margin:10px 0}#time a.chip{display:inline-block;margin:10px 0 4px}#time iframe{display:block;width:100%;border:0}.tabs{z-index:5}body .tabs{bottom:calc(16px + env(safe-area-inset-bottom))}body main,body .page{padding-bottom:110px}.w{width:100%;text-align:left;margin-top:8px}.big{font-size:2.6rem;width:100%;padding:12px;border-radius:8px}.row{display:flex;gap:6px}.row .w{border-radius:8px}.logo{user-select:none;-webkit-tap-highlight-color:transparent}.note{background:var(--card);padding:6px 10px;margin-top:8px;font-size:.85rem}</style>');

// Logos, picked from each card's name and description
const ICONS={globe:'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',pin:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEWl3uPX5/RYr+Ub4Igrmd9T6KMTu3hh862w2fMjlt9gs+gDr6w6oePG4/cAf78A/1x0vOoAf38AVf8Ao6MAqv8845VDpeN8wOwA/6p//39F45x8wesAAH8AAAADh9r+/v4D2ncMkuYBi+T+/v8C43oJ6IEA//9Vqv8Af/8Y3IQTktkp4Yw/f78um+EpmuJJqONQrOU14pMilt4rmuFVqqoAAP9///8w4ZB/f/8AVap/f3+RxOqKx+4A/wA7ouE6ouOC4yI+AAAAQHRSTlMeFFDjpl0DIf/S//90/wQDMgIDAwNzjf8DApA0AgD+//78/gX//wEDAu/yzAS01m//lPL4AwECsgIDAin/AY+oIFU46AAABBJJREFUeNqlmAl3ojAQgEmR4tVDrXuPNaSggBeIYj3q//9XO1C3LYEcuPN8PiXmM8ncMUAiuz6+kZtuo9WK41ar0b0x8EE/kc0xxENsisPLeUCp4zijEb5RGsyXOGO6uwb4BHB4Q9ioIAhtPOaDNYHsDxhnSkcVQun5AJt9PeAWYFmNe19mN/+JPjABchbi8lWeCUz0gTMwFlIeEhcH/JkmMIHDwhkpxFlXEyuAOyBqHhJbB9jpANmU6fCQuCAVui4DJ3CmIy2hc7hXAydwo8lD4rKsah7IeoSWNhyvvh+Px1VcJhq9nQL4Ct/4Ba6azxdprnhgAxI5cAsGx4s/cDlyzREfeY/hgH14KwJXz5ysOI/BPUmAe2CBnMcTAwP2EuCMU3H8XCFrTtEzCfAV5gUVN6uAdwXrnsNUDGTAYsWGM2kX9kxwmgi4hUeqXCC3RHpTNG5DcoTxs0DWxUO8FwLvoUvVOy7uGW37SQJsfAV+FwGPEq0UgNOiko8iYLMQFpknATbqA2MGniZQb8stfaCWUqTA1yJQy2ykSuHMRs+wzxKz4WODjuvx0UHqehrBQe56DEgxb6yV4UseHLLwRVUBtj3SD1+lQ6wgtrmk0pUG2A0GRC6JrgvneNfi8p4iBaDhvJXSfPvuA9celfNoX5r12MYIyhXCun1sNo/tdXkkeOSOsJToZ+VEL6tF3mCgKkU8EtQAGpudulha0hoLVBZLWXnYcnSBxNvr1Ie69VwpyQtK4oHmEp0F7kYHOIHfWkvkw4K4C9AritGLB5ptxbZnaADpYbPVb3y69BqTEQJ1OgtKejv9Xk9tOlUNgKwb5fJfpcl4dYDY7lGFyST1GvCJNOqgyfRrdvS7KVk7daKM8s4hkehFqBHpJcYURKaDGul59YETPusrnFh9bzMp1rNfu9qnqy6C9htCazixGijIBujEs+uuqmBT5dKZj+yvBFa6tFQjKmDm0hzRafD9bC3gdsOHWvobkv8AlvQiCqvaQPbKvrq0ExDZ3aEU6O2TW5RBQS/oxIMTPk1+1nI9tr29PX18YZ/tGprMRyJGbsJ0gCf74R1k2NYwStMw9D9X6IdhmkbDoW28s25tTwH0fmQs24pC039xXfclk85liU4n/5o99v0wsuyM+oPJgPh/zIpMPyONP+VS4AVfHuVcM7UYgCcGeogzi6x8svlvgWN+xDUtAsL21vOM0C1NyiTbtNOpGnlxQ+P0UwB8gMgdV0snCDqCITeCBzHQFMx6yV+VYoqBnkdSVzRP9E+4ZU/YL6M1W+FYn4maDi0mVgquEZF2FOZmI8Xm5oi2aIPUbFDs/KE1TE3fv9g1B8pQY99Mh1Y+1z6pfDm5HDGxLetXlIamiex3wY9hGv2yLJvAxfVK0/8CRArvEGvl1GAAAAAASUVORK5CYII=',pic:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEXNzc9xcXFnqJus2Z7GzdBcdX9VVapmfYdPwN6ksLa9ycliuFt/k5a2traM09Tt7e0AAABTbnlFoUkqtvVOwfeC1fr08vLS19lVcXxMsFBlumlke4Vje4RddYB70vY9nUFpyvVHvvX98nNBnkN0wopgrWNbd4Jzys5txbE9nDxXtWlXtZB4i5NBnTtQqml5wX2bqa/m64b///8csvpVqqrT5pP373sAf38/f390h5GClJsAAH9Otq1sgot+kJit26gL2fXpAAAAQHRSTlMYAuz//9QDuf//F/9aDv//AP7////////+///u09T///////////3//////2///////wH/A///AgSHZgL/tGv/p+VRZAAAAsxJREFUeNrt2GlbqkAUB/AxrW7dbRhAHVAC9bKquZteze//rZoFZFMUmXf2f8yKp/l1zhFfeAAUHHCnYO1DBPVRi8AF+ZpV5SjwxMH/8HW47zx2K+Wx8zwEhIL0aajbbQGx9SFcQ7CAG1uS2lLlEMLewCcAP23GVa2PkfYnBEAnP7RfWpXzQhhJB2BIG241BaRFmx6CDql20vwrIM0JmVuHddwSA7ZYzzqZpjBQ+gYV2ZJLx5KVs6A1l2/I3DoPyjflXsA5e1wATUtR8kcV5cTVH4fp9HAZVPKHlTAZr0czvQ5USOcWe2bfo6TmseyteuRxmF8FKnFV6d/isleswt5SLgdmYlkha5kRSK9Z5q1gVClxl5Rb9epsJFVBGoe/KPyACFBxltNpPfz7y+AOoeB6+zK4G/XRKBAHWoim76iGkZyBaRjpC1eD4xEDkaGq6lEw1TB5suC2UWkVO49ViLyAA6wyQ1UTYrpYUz0PknMOiuK56slEOidp6YUgb5g3barFoXWS50Iw8FBcop8FTrMFoOr0USLeQ/LgAGO3LGigFIiQE59zEcLILQkGo7Q3Gh+POQjTOGXApuuhTOKmfQYiP/+CF1T47y0L0jcMHyAvEKNBwnM1zS0NjpMNUzFu2v2paZpTEuRvGAPHoB/dPI7GYpQEUZ90FRw9Igbh/LinDUqDiNwxOJHw3hmEIBljOZCM0U+D2IgbpvlTEiQ14lTovWPEnjYoC5JkRDdu+CYwVyJOerdUmBcrgvmmcUUwWyLGfsUK82LVlgvGeBuYH6MvGIybPg8i760ouX/APf/9LKihcWGJWjbvNFr9++OtcLAtNUQuMZ7Frlke+CKoIWIR1OCLoN9duraaVF9VTeiqyn4F8JcuCYu+Zes+vS1o3advYA3ANdx2bQEbSdsm9bGV6RqC7b5TOftPWpzYpe4iWjvPxKydZ/e8uheZL94R8v5E2U2fAAAAAElFTkSuQmCC',snap:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEWvrh3OzR7//2f9/Kb7+2D9/tQeHhZWVlmpqqNvcBI8O0L//z/q6uX8/Hj//6rExbm+wLPBvxr9/nd8fIC/vz8/QAiAfxaqqlWDhX7/vz//qlX9/Yj+/QH+/v4AAAD7+1f7+GgKCQYVFRD9/Sr+/vz6+1FYWAw3NgXKyce1tq+IiBZJSQv7+nD//wAoJwMlJSjZ2dX8/Iz8/ImHh4erqhk1NjhGRknt7BmYmJPV1SWVlhhmZhBqamp3d3jo6CPi49w4g4dbAAAAQHRSTlP//wJY0in//////wT/kwP///95/wT//wP/BAOq/v8A7On///4Ltv///////7EB////do7/////////////////9d/oWwAAA7hJREFUeNrlmWt7ojwQhgMIeKi17Z7eg4TOQEEBQURRPP7/f7WBrrtugRBarms/7POVeDvJJJPkCaE/JC8otVUlHveC4FlQrGkQKyr79Ui+csiVR6ka90xr2laWZQZPdgG4BY6o+v87aFeZY5X+ewO0F1T5AC6P01Towr4CGW/1IVyBXL0SGXDRBY8Rx/bILoByJ7wiRjkH3lOlEx5LjUL/o0Re2Oa0Iz3bC5l8puNpZwqoTKhqdgc0VTaGK6s7oBVTYveaWknewC3keFJT255NGlKy3buAQ/14Oh31IYK73/L7bBP+nFmHqPeXxg9d+jqEhNtnhcQ84AHSn7RXTVI4WLxBJAGnuz7sjJJ26HO6HZCX+n/zYW5U6AH8euALBzio5hnGHAb1i6UeKEFi1CiBx9o01wP9jVGrjdseuK7r8GunSWugwwmQhei0BVrhJx7wFG5bAjOc84B9zFoCCc54wBmSlsA18IGw7hpI/j7g+k9nWeIDJ/j45yY2cdyBNM2qivVN2YbszBo6pBlIINI1CEPgRjgHRNgcN6XclIF5lbn0k4TLY8TXFkO/BHy7z3vYN4Q1x0EJ+Px2q3MgTZYitGUyBGdbApYPDmsfUJ814nQEn1RkueokIu1DfGjqbLiXKqdN9dHm7KZ8YOqea+ZhzVnJi/hAzZu2AzpDPnDotANK/IWSLxWpFdCJ7vjAu8hpAyRNAbLyUF0Ra6YNps3zWsezKNDyUWCpLDXfEgQ6MBFZejNwLBEgW8yC5aEPzrkZKLk4Fy82rtQAlA6wmYiXr9kGBlI98PGrj9o/RislrOZ4pBroIaa7i9FSl12K6FUCD/BgvEuTm7p9C5RC7dPsrjVudtLCrHoMzweNbXnJXBzWT/QItEFWm+UzOXzR6q8T5etF6A/W54aJfeYf128Vla99zxVLj2Ce6uWSN5zF1wtWbVK9iuKaHocRYrQ5VtaI5XGTfx3qKUpihyUvZJf3/d47hHAszcu7I4bFV8d191WXx4B3nScYvcn5PALupT4gfA8j8+F0uQ0P/IzvYpAmW8kDbbe8rrIIPX5zSyGNvlJ2AExPTCmC02SLWKqAzTKVWAI0dP1mlyW3WWgsYARZ0+12KtIupt1bVZ+79KrGdNSp3WeqCzaG37o0JO9zy/ReKC9CGSksU2qPujF1V1S2f9nOHx5HM6aL343xj4XXU4rXhJ/WvUzV1fu9dstc2dfHgOvjwj2LM37pWe8J7oXhcsBvQCqP8r4r8bjd68fTk5Ib9iP7yvkOZFPXtu/12icAAAAASUVORK5CYII=',tg:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEUArez9/v4Ms+8AAAAYseguuOiN1+zN7PItt+ZPw+m05PAotugwtuVuzOva8fMA//8Sruj///oAf/9Vqv9/f/8Aqv9OveRDu+JCvehOw+Nxx+N70esAAP9Vqqppx9cAqqqj3u7//9A+t9wxt+FYwN6N2tq26NfO2tT/6b///3///7AAf38/weFHvN56yd7Ozuba2uz/39//4uIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB1YcZdAAAAQHRSTlP+//gAyP7//6r//8mT//8ByQICAwIDT3T/Ujb/AQMyA/8FaHNWIxcRDAIFAnB2RxUOCAkAAAAAAAAAAAAAAAAA4VR3gAAAAmxJREFUeNrd2XuTmjAQAPBNlpCEN+j5rqd3be/Rd7//h2tAuSKEg8D2n+6Mzjjib9ZkDWYDeImFeXzaRir0soyPjizzQhWtPpsPf7hCUD2nKT5vVX0ZjI03WG0R7xrgEvFj6ABZ4HCHd3kNLjGPZnBXc42H9AIu8Uc4k6vI6FzkJZgWvyg8I6pyHAHvUZF4Rvxm5hoWuCLyzDjucAHpk6ACzZd+KQDXZJ4RdwgvHiUYIRyBMLj3Cl85pQjfISIF+QOEtGAEGTXIaUEFtHPCQ2rQ+69BoQUhKPaSMaYJwOp6HbAqJEmGwpfsGgmfD9bJ9WfoIvJYsmYE80Dhs1b4c8A4YJ3YTwaFnzBL6Ing5sTsISaBN/PK5Ab+vuDuoNgn7WmI+6tmEGzPq0mv4XWrZgDUgaVK4pvXfDzI97LFJbrlsXh8ht0aZqfyQv/9qukDddBTcv5A1dhBIbtcICxet2qsILcU8GWw2nlLmAiW6fGuZ6manq/c+t3GYPe6a03vpHDtBzejx60Dq8GlsA0qWXK6fkgkY5aGwZ/e21vCutZwZxDqdwObJ2EC2F9J1kkevWJLG+jPAG1zbFkaXG5S/qiqcbnrbeSIqnEA+ZilwflGL4eqxvmvyH6gapzBZpI+BdgcSU2SYXl/SPqHcBJokjRkIghB4Bv9zi6Admv2D/YptEG/1yMHFXjUG3DiFsEjdRPjEda04JG+EZRTt6rwgRI8IqQ/OWG7Ly8oG5JQNSQPhC3TddkyxfTLmbapi0t8Imk7q/N9XjfGfyvKxjhJ617tsMgbhwvFpMMF6DtcqI8/VtXxhzfl+ONQH3/8AcylGmenxirdAAAAAElFTkSuQmCC',link:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEUGRnH9/f0AOmcAAABQe5lVgJ0ZVHvQ2+MyZolbhKC2yNWIproaVXybtMWovczF093b5OoAAFUAVVUaVXwnXYEzaIlkhqB1mLDk6u8AAH8AAP9Xf5pgiaQUUXogWH4qX4NXgptagqGSrsF/oLYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADVUeQAAAAQHRSTlP+//8A///+//////+j/////wMDwXiGNP//AgEm/57//ykp//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAI5F7UAAAAmFJREFUeNrdmdmWgyAMQCMoILhNNzv79v//OCpo0dpWSJ4mDz2l53BLyAYBeC9PnH8d9xAt++PXAOkEhk9+KgApxYmPwJdnfhCAFnHgzy8D8IkXQCJFrzXwHRWvJ+447PgByOTAd8BPgg4oTp3KBRBKweEVSOUVjrTAI+xpgcS4fymMXT4JaKDaqpZSl7kgQWZ1MkmlsEimdDITg+SlyVIkJguwLLmWJp7I8mlZpTFVMw7QPK06l+mcJpV2/MNwvDc2OVBpf4my9bR/qTebWWLFEPZN55Ot1jF2aVZ5bt15+BLFnHeJ4+GPygidtcdjyrROS1YNdo+pZfosR16v5/nDfjcYV2S+fQzDA2f+44CD49QU8aw8v6kYnuf2Uw2DlqF5mdtP7a92ixXEfd5bErSFLG0SLVbiL5vZexxu1E+zR7w6MF+JW/qO/M8wnnzES1lYPvXjzR8v9A/1t5vr25i5lvoseWNm3ZwJPx/xRBgP6rv7N4VIzsIC7Davz49Jk24O4dqvl9f6OiRs5tkUou/zQlJK66WQUH9bBVZehCg8z21h6dUMJM86rasZvzN7g8AC4ePsx6886xik9guPaI3y4zeiqNvS2MwvERd7hy/RZa6FHUZeE3PsWDnqhubTFUecnalC89/yNmInl1O0unoZyevm/7h6ktnj+XTdyRnKt/tTW2VMOQ4QPBDNyh0HFX9CXvFS5E3RzHGa4OZZXXB1RnLXFnmppayrVgHV9Z20GfCvhbxVRd5MI2/30TYk3zl9y5S+qUvddqZvjNO37mkeF94vjwv2+eMb9/zxPT5//AHAXhVU6mLqmAAAAABJRU5ErkJggg==',fb:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEUjNF6kpLNCUHRXXJeEjJ9/i5rg4N4oN2J7hJn/6dQ/UnS2yLa+wccQIU8AAADp6eUHGUn29e5OWnq3vMMcLVkAVVVVVVX///whMl0jM104SG6QmKgqOWIyQmiKkKQ6SW6nrLdaZYIAAFUuPWbFyMwAAP9LWXt/f38AAH8APz8oOGIhMV1NW3wdLFk/Pz88SXE5R2zl5eUA//8lNV9TYH5wepLQ0NAAAD+FkJyvs73V19cACDxAT3VVYX5zeZIADUAnCPOwAAAAQHRSTlPoEWcc/xb/av8GRA7//gD//v///8oDAwXT81D/qo0Zaf//A5f/AUUCAgTKez27BDn/CgGu//8LBBb///9HPRv/7Sbu4gAAAzlJREFUeNq1mWl74iAQx9Fa2z0gJI3mMCZe67oeVdej1R77/b/VEqIxGphgivM8+sLgzwGGYeYvIjJr9uL3cBj1x66HmXnuuB0Nw/jTl6b0a0jyeYO9lv7ExtwoTV6xzSZz5zBAHRiP/ugjLDG7P5UikRjn+Mw3iuVmPzhiZB74i+EiGxcaihw+uAjIlttXwHEvh3w4DOyR1wArW3BPeiCQzeBdHccW2fYJ+SsH/iakja+0Nv+aGNgklRW4tUIng+3ZQmaAdyR0cQmz77PxgzL+fZbiYTwOMz6i0/qB/tGM5YmV0zqidH8rLoTz1o+tTqfTqm0sL4+0t+leH4E9Bwg/uugYZmr1n5sccZXG4wH4DMQLxS3TNDJm7qggev5kgQ3iS+OF4qczHAPmPaT4/bAxHDgir8B8Wxc8w7So4GdDhjkCGyQA1u+SZxhINJsgiUbEeUP5Ack7aAzEKzPlxBg4+gbkKzo4AU2jLtkTHjvOKAE+kwjgefuTa7WF5yFrY0mmU2Uo7uEScnCR2dw32VFJhroOOx+IxY8PHTkrnXHdK8pEPoPFHtpKQHNQnHfiNWySD6wGfKKFufGONNEL6esC8gOIyBJMWW8Z4D9wT7iLDlvDufS51e12rdppDdddbtDezBlwIn2659kqc4YT6wLACUHOTPp0YIjMtADgjKBQ/nRgCoFraHMqCMgL1wNZhkCRXg+rCIjCEmuI2wi4m0rsMg4QcHk+tph1Ut6+ldgCAroICNOrT0qcPlFBdXTdWeZArBWIbwDUPWVPN9DVOmUWNoFeYID6eoFtKDmUAVZZ+tIIjNNXqNfDCnQFlACyK4A86AROwGu0BDC+Rpf6gPyi116KaC+W1Mu5Yg95OadccCoAjwUnWBKrA48lcUHRfoWHadEOtRVXANO2gvUr3+Wdniow2/hArZm6h5nWDGoeVYHnzSPQ3ioCL9pboAFX9fCiAY8lgpUMeLQBAMxJBCwit2Nxr7frJLaryYECEUMqs0DySnoZC2SWrwhBrlAI4lLVuJRU9SmWquJZ/9AqppWR+ygo93Ft0dcpSOqXTG8g6uqXnVWFcV9ZGD9K91N90v0N/lz4wt8f/wGOwnQCl9/ItgAAAABJRU5ErkJggg=='};
const pick=t=>/facebook/i.test(t)?'fb':/snapchat/i.test(t)?'snap':/telegram/i.test(t)?'tg':/openstreetmap|flightradar|\bmaps?\b|location|flight/i.test(t)?'pin':/photo|picture|image|exif|color|JPG|higgsfield/i.test(t)?'pic':/virustotal|urlscan/i.test(t)?'link':'globe';
const logoImg=(text,to,cls)=>{const i=el('img',cls,'',to);i.src='data:image/png;base64,'+ICONS[pick(text)];i.alt='';return i};
document.querySelectorAll('.go').forEach(b=>logoImg(b.textContent,b,'ico'));

// Countdowns and app links, placed under Epic games
window.xToday=to=>{
  for(const [group,list] of Object.entries(EVENTS)){
    el('h2','',group,to);
    const live=list.filter(e=>Date.parse(e[2])>Date.now());
    if(!live.length)el('p','chip','No dates saved yet',to);
    live.forEach(([name,a,b,note])=>{const c=el('div','box note',name+(note?' ('+note+')':''),to),t=el('small','',' ',c);t.style.display='block';t.dataset.a=Date.parse(a);t.dataset.b=Date.parse(b)});
  }
  el('h2','','Check for outages',to);
  for(const [name,slug] of Object.entries(APPS)){const a=el('a','chip w',name+' on Downdetector ↗',to);a.style.display='block';logoImg(name,a,'mini');a.href='https://downdetector.com/status/'+slug+'/';a.target='_blank';a.rel='noopener'}
  tick();
};

// Clock
const page=document.getElementById('time');
const local=Intl.DateTimeFormat().resolvedOptions().timeZone;
const popular=['Asia/Manila','Asia/Tokyo','Asia/Seoul','Asia/Singapore','Asia/Dubai','Europe/London','Europe/Paris','America/New_York','America/Los_Angeles','America/Sao_Paulo','Australia/Sydney','UTC'];
const zones=[...new Set([local,...popular,...(Intl.supportedValuesOf?.('timeZone')||[])])];
const valid=z=>zones.includes(z)?z:null;
let zone=valid(get('zone')),star=valid(get('star'));
el('h2','','Date and time',page);
const clock=el('button','chip big','',page),date=el('p','chip','',page),hint=el('p','note','Click the time to change the timezone',page),pinned=el('div','','',page),panel=el('div','','',page);
panel.hidden=true;
const find=el('input','q','',panel);find.placeholder='Search timezone…';find.style.marginTop='8px';
const rows=el('div','','',panel);
const fmt=(z,o)=>new Intl.DateTimeFormat(undefined,{timeZone:z,...o}).format(new Date());
function row(z,to){
  const r=el('div','row','',to),b=el('button','chip w','',r),s=el('button','chip w',z===star?'★':'☆',r);
  b.dataset.z=z;s.style.width='52px';s.setAttribute('aria-label','Star '+z);
  b.onclick=()=>{zone=z;set('zone',z);hint.hidden=true;panel.hidden=true;tick()};
  s.onclick=()=>{star=star===z?null:z;set('star',star);list()};
}
function list(){
  pinned.textContent='';rows.textContent='';
  if(star)row(star,pinned);
  const v=find.value.trim().toLowerCase().replace(/ /g,'_');
  zones.filter(z=>z!==star&&z.toLowerCase().includes(v)).slice(0,v?30:13).forEach(z=>row(z,rows));
  tick();
}
hint.hidden=!!zone;
clock.onclick=()=>{panel.hidden=!panel.hidden};
find.oninput=list;

// Weather (Open-Meteo)
el('h2','','Weather',page);
const where=el('input','q','',page);where.placeholder='Type a city, then press Enter';
const found=el('div','','',page),out=el('div','box note','Finding your area…',page);
const src=el('a','chip','Data: Open-Meteo.com',page);src.href='https://open-meteo.com/';src.target='_blank';src.rel='noopener';
const sky=c=>c===0?'Clear':c<4?'Cloudy':c<50?'Fog':c<70?'Rain':c<80?'Snow':c<83?'Rain showers':c<87?'Snow showers':'Thunderstorm';
let spot=get('spot'),asked=0;
async function weather(){
  const n=++asked;
  try{
    if(!spot){const g=await (await fetch('/api/geo')).json();if(g.lat==null)throw 0;spot={name:g.city||'Your area',lat:g.lat,lon:g.lon}}
    const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}&current=temperature_2m,apparent_temperature,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3`);
    if(!r.ok)throw 0;const d=await r.json();if(n!==asked)return;
    out.textContent='';el('b','',spot.name,out);
    const c=d.current;el('p','',`${Math.round(c.temperature_2m)}°C, ${sky(c.weather_code)} (feels like ${Math.round(c.apparent_temperature)}°C)`,out);
    d.daily.time.forEach((t,i)=>el('small','',`${t}: ${Math.round(d.daily.temperature_2m_min[i])} to ${Math.round(d.daily.temperature_2m_max[i])}°C, rain ${d.daily.precipitation_probability_max[i]??'?'}%`,out).style.display='block');
  }catch(e){if(n===asked)out.textContent='Couldn’t load weather. Search for a city above.'}
}
where.onkeydown=async e=>{
  if(e.key!=='Enter'||!where.value.trim())return;
  found.textContent='Searching…';
  try{const d=await (await fetch('https://geocoding-api.open-meteo.com/v1/search?count=5&name='+encodeURIComponent(where.value.trim()))).json();
    found.textContent=d.results?'':'No place found';
    (d.results||[]).forEach(p=>{const name=[p.name,p.admin1,p.country].filter(Boolean).join(', '),b=el('button','chip w',name,found);
      b.onclick=()=>{spot={name,lat:p.latitude,lon:p.longitude};set('spot',spot);found.textContent='';where.value='';weather()}});
  }catch(x){found.textContent='Search failed. Try again.'}
};

function tick(){
  const z=zone||local,t={hour:'numeric',minute:'2-digit',second:'2-digit'};
  clock.textContent=fmt(z,t);date.textContent=fmt(z,{dateStyle:'full'})+' · '+z.replace(/_/g,' ');
  page.querySelectorAll('[data-z]').forEach(b=>b.textContent=b.dataset.z.replace(/_/g,' ')+' · '+fmt(b.dataset.z,{weekday:'short',hour:'numeric',minute:'2-digit'}));
  document.querySelectorAll('[data-a]').forEach(e=>{const n=Date.now(),a=+e.dataset.a,b=+e.dataset.b;if(n>=b)e.parentNode.remove();else e.textContent=n<a?'Starts in '+left(a-n):'Ends in '+left(b-n)});
}
list();weather();setInterval(tick,1000);setInterval(weather,9e5);
// Speed test (OpenSpeedTest widget), loaded only when asked
el('h2','','Internet speed test',page);
const run=el('button','chip w','Open speed test',page),speed=el('div','',null,page);
run.onclick=()=>{
  if(speed.firstChild){speed.textContent='';run.textContent='Open speed test';return}
  const f=el('iframe','','',speed);f.src='https://openspeedtest.com/speedtest';f.title='OpenSpeedTest';f.style.cssText='height:420px;margin-top:8px';
  const a=el('a','chip','Provided by OpenSpeedTest.com',speed);a.href='https://openspeedtest.com';a.target='_blank';a.rel='noopener';
  run.textContent='Close speed test';
};

// Ban check: the edge function answers 403 to banned visitors
let banned=false;
async function check(){
  if(banned||document.hidden)return;
  try{
    if((await fetch('/api/ping',{cache:'no-store'})).status!==403)return;
    banned=true;
    document.body.textContent='';document.body.style.background='var(--card)';
    const box=el('dialog','','You are banned from this site.',document.body);
    box.oncancel=e=>e.preventDefault();box.onkeydown=e=>{if(e.key==='Escape')e.preventDefault()};box.showModal();
  }catch(e){}
}
setInterval(check,30000);document.addEventListener('visibilitychange',check);

// Admin: click the logo
const dlg=el('dialog','','',document.body),logo=document.querySelector('.logo');
let key='';
async function admin(action='list',target){
  dlg.textContent='';el('button','chip','Close',dlg).onclick=()=>{key='';dlg.close()};
  const input=el('input','q w','',dlg);input.type='password';input.placeholder='Admin key, then press Enter';
  input.onkeydown=e=>{if(e.key==='Enter'){key=input.value;admin()}};
  if(!key)return;
  input.hidden=true;const msg=el('p','','Loading…',dlg);
  try{
    const r=await fetch('/api/admin',{method:'POST',headers:{'x-key':key},body:JSON.stringify({action,target})});
    if(!r.ok)throw r.status;const d=await r.json();
    msg.textContent='Latest visits: '+d.visits.length+' · Banned: '+d.bans.length;
    const button=(id,to)=>{if(id===d.you)return el('small','',' (you)',to);const on=d.bans.includes(id);el('button','chip',on?'Unban':'Ban',to).onclick=()=>admin(on?'unban':'ban',id)};
    d.bans.forEach(id=>button(id,el('p','note','Banned: '+id,dlg)));
    d.visits.forEach(v=>{const c=el('div','box note',`${new Date(v.time).toLocaleString()} · ${v.device} · ${v.place} · From: ${v.from} · ID ${v.id} `,dlg);button(v.id,c)});
  }catch(e){key='';input.hidden=false;msg.textContent=e===401?'Wrong key, or ADMIN_KEY isn’t set.':'Couldn’t load the admin panel.'}
}
let taps=[];
logo.onclick=()=>{const n=Date.now();taps=[...taps.filter(t=>n-t<3000),n];if(taps.length<5)return;taps=[];key='';admin();dlg.showModal()};
})();
