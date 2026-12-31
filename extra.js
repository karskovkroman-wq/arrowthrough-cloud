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
const ICONS={tt:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAABIFBMVEUAAAAAAAD9/f74J1D7MloEBAQX9eom+O4o189r8ecGBgYDAwP0uMVMEx0FBQUFBQUEBAQq7eQIGBcY7eMpDBHxp7j15+yNIDbP9/X6HknzOmIQKCcn5duJ8uyv9/TQLE10GCo7ERlU7eZQ9u7xWHn0aIfyd5L0lasko5xWFiPyyNP52+QRMjAnrKYotaz3Q2gcamUbmZEnxLsqy8NSBxVr6+SGHjLTMlTz1dwUFBQNIB4TVFAaYVwkiYR6IDKQNkqU5+KtIz6zJkHXHkLwg50MQDwbRkIfjYYUu7AhbWogenUzmJN+DiJ0enqfJUCOlZab5d2rHDm7RF6mX3GvjJe8zszAHz/UfI/R5eXvYH7wj6bxsb8AAAAAAAAAAAAAAAA98SGmAAAAYHRSTlP+AP///5b/////acn//y1Isf////////////////////////////////////////////////////8Y/////////////////////////////////////////////wAAAACnYZaOAAADtElEQVR42rWZ6XqqMBCG50AAxRWxWKVWbd2tdt/39uz7vt7/fZxAgSIJSVA6z9M/Fl8nmck3kwGe8aykK0rONUXRS6e8x4ENU3IQsZxSWhSolyHGynpyYFEBpinFREAejoGkAgVwLlIQqIOw6SLAMiSwMhdYgoRWYgN1SGw6C6jAAqbEAxfiRYiwPG+eCKK8im8cIojGY3/NNWPIiQyI5ktGc8zQ9jjZEwB5+5RRN1Yd+33c6tD+HwWW+cCs5FpXHrHODIgmdABcka9Y2whiCw4Bre1b+hNhoJIAiF2sMrLRBRYhCVDqvac/UgyA5WRAqcvQMhB0cA4ofYt3EUTP8BxQ+hR7AkEoxARQ+rx7bts2JdAgKqoRoLS+aWq7lFwE0SISBTrId5SwgOCKKUCckffH1eiaQbQsUYEyqkZFB0R12gdOLBZQwcBcMuC/xvgRWI8CcxjIgNgXr6az6WUlDMzX5V+TWCDGxR6Typs9R6NVVZ0Hyujgqp+3YoBFiMvCHaz5qmkah9mb63ZnDliAg5+Nbr//vEvsIcbRY1KZ4vphGtlVh9Fo1CJAgMIXGRsigAodaGccXNPbqoZ8RAAdZrtWqxHHGWhBPsM8XJOkAFijAamWowL3MG8zSA5raeCl41/oQCwL3MLhDfyzJtbSHg5xf+DtX/5PQ0bbCB0tA7QNzXyIr9VzMwP/JfGQSJsdzTS8WlRHCH0cVaFTFQZS8nCqmQ9f/Yt5j32MMJA4evua6e6ghWTUItWGA9QJcaisqYb/zfDBEgQWCfmy/Rwc1NEtJAaSAouBWR84SgzMkSXgbE1tUvQd70TW/7jAat/JIpXxgDgoIeC5H3vseIF1ryLL6MwDSn051PvOfGCP6SGt0L9VD/3Osh3KdsNcdz/dJlU6Wuj1qDb4yjD56n92gfXiIZnGMpKZ9z5KszTTAmn94NanrSEuVp6DfRndsVZMa+dequuBFB6+Hg73cXlRPb04wUrRZl7RaA3n7maoI3LqqGlueL+BQ4IYxySmJa5k1sNNVrPZ9PdggB08Yl/vqU371oZEtTzWxxbbwZhrxYubOB4jCRXWxcf+IVGaN2ZEgHM1+x7BTdx6UOPOHuIvj9eDUCc47mO5ZfpX5l9vD457g/z45GS8gruiuhyuBwLXW2pn3L7Hq8QrdWioNRIa33BGBKNaq+XA7todweENpDAUiRlipD9mSX8QlP6oKv1hWvrjvvQHkk8wMk1/qPsEY+f0B+NPMLpnvVw4XfxtBfn6g/v4f5WSSbhDvACPAAAAAElFTkSuQmCC',ig:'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',pn:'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',steam:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAABIFBMVEUQbKESX5MThrlaaIcOKFgOIE+KkaMIIEwOLF4Sg7U4TnaRqsITYZQUhrlIU3H39/kaSHn///8XlsoUjMF5oL3///8ADT8YSHk0c59VVaq+0eAAAAD+/v4IGTYIGkYTV4oPJVUTRnkRN2sTZJgTdqgACjMSTYEQLWETbKDo6+8AAFUThbgAVarU2uILGzM3R2uPma4oNlhHVXZtepXFytWtt8e1w9LQ1N0AAP8KGjMAf39UaIuWo7ja4ekJGjQAAD8AAH8EPXpwhqULGzIJGjYQHS4ShrgnOmYnWIcuZpMJGzUJHEcOJVYTeq4A//9TdZpahqqXs8qmrLz+/v4AVVUAqqpIeqJ6hJt0mbcJG0UJHEcLIS8TRn0TR3oUXZEUYpafWS+RAAAAYHRSTlMaYFf4nuf/HVmc//+5Gf8cpo8WiP9bmBX/A/8A/v7+/v7+/v79//7+/f4D/AP+l////////////wFqAv/+/xgEAgn+R7DIyP///ymSypwB/////8oDA////zJkFiadmZlP7Wh7AAAFbklEQVR42qWZCVviOhSGg8u4jjrrXULTNFqwCJR9VRRQEZ1xG8dl1Jn//y/uSZuWtnQJ3u959KlN8vY7OScNRIQjdWj9fh62i8UTS8Vie/jsaQoVimrIwU9vWDxRAjopDnuieRYg9H9uHysROm4/RyJRBO68qMSqeB6BRG/CxSDDHPYkcBayJ+EQntlWpNWeNomCpdI7VmbQcS9YQkGHQ2VGDeMc5mYJdxJ2LgqYw0XlDSr6iOh/8wLECfDorTxOPJoGzuJP16M9IrdeJPOhK7RsmmXqp7bd6kGOv6GctfJDzUiDjNo7U9G91ZPzO+xJ8VbfpT1qVDzEns9hDkutDx+Oa5+4yGNhEckXNG2kp9Qs64ECtx0uyfCaDsUoNA33uux2WHIdQsWQZKDwZ5Q2KCHUfCjYfxeoaCd27SBe0eeJNKKL+StRXYhU7Tu3uuPmnNc3sjKSZJAoZXv0BlSfWS3tv6tACZl24BVBJFZeeMhPJNngrTW2qyvluo2ubSi6aV8pYjx5skLO4QuSJGFwH+y56UjPK3rVsWjrAmDgsJfII/ZIgyplw1MzFYVYmS85QALVjQ7xLwlg3R6o3PqKUDyo6fb7hQ9RDi8kA8mBHVrZX9bOjbIiui3gHJKJWExhWZ/3A0s6tarRdIBkCeZwWcJg2Z5CPbCY6zqp+bJClgF4ITGFXVngBSRlMRlIDdmQFw/RkmyOQ5Mysp806buEnhLtifKFul4kCWVDyBNKqkJKRu6rapH4CnuDOIVNJ5WIFmgSsOZ5QRPP0uuSRbH0iMugF+grobEiDx5P84SMRNQ1E+j2lZdwgeZHJA4pBk1cAaZaKj1U4KJiiKd4+n9DP9L7lThkM1ApbpVRYb3uG8yBYLpKI5ikFNyWjFJlRCkzB+4WQKeBvJsZhiSVdIiMQmGySY1IKJBv2106jSyk41UwCY0CptMHQZtkP4F3O+XgG/rgX+4TmzDv3XhcY34qpOxCAAhBDPisELoKe5sRDTOapQqMDwF+me68Np+t1uKsVVfNETwzOyWaXUabYSOsN75xEO6wZiUiy1g2REvhQI4bMMpWB9NpLmUpi1Yfbf6ICqx+xQhlg8AUd+NwbLGP8IfouYI6ylJfqussG8djC7CnfImbfuOKUY/HajyOMb5JbRqxxdZlzHk/1FaTeKyP0T94axC3wA60rLBYYkxL4C3gO9THy4x169HEq+yZBe4m87Rl3Ect/JcGHc8eo2zuMw2a6hrTktXHLYTv8KvGkdpVIxR4w4E1GZz2CjAEH2Nf7D/BZtjqtRzWpYAvAIPPh3d4KyPuMG3QnJpDBnO4JgHMbAGKAzv4JePeZWfBt4/GF8u1DPAFUNZn7Dx+VZ27qgYzueZJ0FiDiI0zLZPEU18BZAOPWiijZmyp2j1P6b1IUAF4j/AEzWmPlopaR843qTxOqa64Rcjs+LHRuLlWM9o1LEA1oyYqZRkUX83yeH3ScgZvw8ZY1J3Kt5V7Cd66zRNAyPakKTPm79eb6/HZ+Oozv7yW4KlIHBOI78u+oNWxPYN2UR7I+HMCnnwB7+PUtqf9+l/n3fBZgqZupwAQOMTI499eovr349rNzeO9KsX77fjzAFsdL3HbvdyW4nVa0+c2rTz+s7v9Bu3+wflW2MnSG4l+nu/sC4ip2XkpHy9w3NfBqd2dWXA7wOvEnR/CJrO+A3HvSgh67awjt14iDiQh/akdaaXwpF6iDnUvOxh9l8N9R7hzKXFK/BNz5F48bI/jeFeZY+fLvI2MZO4J3KX00X0HkO/nVva4gizQytx7mLzOTP9c6PBogHm6F9CpRcM/O7P+twJfIiuBH+fmPq2cWlr5NDf30SoFdBk57D93RSUjQxJ5QQAAAABJRU5ErkJggg==',mc:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAB4ElEQVR42u3cQW7TQBTG8W9mYpHuUYQoXVTqHSqkigtwHRA5AgiJ3qVSewCr16hahbKgZYVAJXGehxVsqiaNp+NR5P+3dTyj/Oz3YseTuL3ToyjSKb6VvJkh0TFNNHkYEs9CCAAEEEAACYAAAgggARBAAAeWUcrOrWvkbSyv7t/otImHMDZBIZSbPwnQ21jfP1/Lqe08xuTDbhLez+NbzeNdkfmfpISj/hQrHxekO/2mBw62B94/G/s/Hj76R8+b0mp6AZSkRX2x0evt3UQhhM7zzeuZtMGH2LM3+5Qw14EAEgABBBBAAiCAAAI47LiXJ69jyr1oam4+feu8b6uFXrw/kHyZJXpm2768zY0oYXpgycRl0vOYp0jRGjAzzevLpDGW01fyseIMpIQHmuwl3LpGFpbZZneLsZqdXw9uDzbKWuLZAW8//sjyMOf/+F9mK7c/n04oYXoggKRYD1zUV1LGi92115H0QEoYQAIggAACSAAEEEAASc/3wuuye3bY/ejHSl/fng8bMC5990XmbZAUpIJP5ihhAAEEEEACIIAAAkgA7D/Z10jHZvXYrkr4wwjXyMdq5Rwp46+LmeW/F875Bv6tuso5ByUMIIAAEgABBBBAAmAOwJI/dd32VC7oL84SdTfl7G65AAAAAElFTkSuQmCC',xbox:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEUPew/9/v0oiShImkjR5dG01bRmqmZYo1h2snYbghujzKOHvIeUw5Q5kjnE3sTj7+MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgtSJXAAAAQHRSTlP/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA++n6ggAAAexJREFUeNrtWN26gyAME8qviHv/t90+dRtggeg8V8fciqVN0goOw40bN26chCTjXjAkrwhmRiU+UKP5LShpsYOm0+GMEiyUOZleCJPexVQ6hEA/VB1DyqGLV6hM4xpu/CExX2g9CTHJ5pJ2OC10QXwsajWzmPGQ88JXo0BaeJ3ReBtlItQWhG3BCNrv6+EaIW9AhpSp6ZhGk6k1kUbMuu2xeyPmfdiPZ4vOKKSh9mMGZa9N+eOpeNxVusxAs5Y6kGIxrx6+pRlgHdnfv6zBgx5c4Fq23mChJmmaQrVUa65NTOh9jReFU2jT9kibxsAkUqVgKgTKvBDRNvFlRoavhECRv6+7vegOlNlxBSc2CZx6BgsY2e4NDNsGKnmqTIOwd6yFRPF8W3x5lJAoVL7m9gcRV6YeAWM/+NbOSpTQdFBZFsQflihjY0aGg2dnWdHjEhkOJl2jagFVursFBmxkRhkzsggYsEvbq7oguTCqW/G6q2sSmNA4dUzz3pWYr5XgvoYW+dLTursVHdi1CuAMqkVT4Uxp5CjymvY9RT4pegXdWqzsMrixGC18fxIAjhyyCQl45IYBZXjo1odxeARjL944HIRrxztxf5SNsvW5W7OttMtsh7O4+AL+B78I3j8xrHHO2Et+Yty4ceOf4glLaQzVG7TQGwAAAABJRU5ErkJggg==',rbx:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEUxVv/+/v8kS/8AAABsh/9HaP/Q2P9VVf/m6v9Xdf+Up/+ouP8xVv+3xP+Emv8uVf/CzP97k//c4v8vVP8yV/8xVv8wVf8+YP8Af/8/P/8vT/9gff+fsP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB6IgPPAAAAQHRSTlP+//8A////A/////9V//8S////dIKq2/8CBBD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAc4ccWwAAAfVJREFUeNrFmdt2gyAQRQcEg6LxEi9p7f9/Z1FXWoPGcDmrPe9u4g7O4EjJnEuSVEU/UGCGvqgWiAmtvKqjyHTVSqSFVxAgxUI0wI/kRpDcDMoALyjeTLwkBLrfn7um+ycB83mnpEMCu4QqgqaiAgssqMcCexqwQDDuNJxzKE7U14yATF4yxlQJhCq2RulGAqA8Y5u0WsRC+ZVZSeOgi8Jd0q9wqGIvkuZi9N9RzwoPoJPnNuU5exNV55kHlNfMIT7bVDHHGKiMVmhFcIDCbUaUwsdf7iBx9PmBucMdCx/ghFbosgtTD17toFDuNhtYoaIsf/m/ZwEKS24esFHkRyaUy3NnX9jwtQuSFLrdL+avUG5aq73aNUBhe7aai0JtXaM31/AGoHBbTezVIhXuC2WIwm012RXKEIXbR8Fu104K7Z02nRTKEIXqqQ0xf4XNwRnk0dl3fjPyV7jWqKUJ757yNkThb79spF0otYPC0wZ6XDU8j3FncWnxpQevhZ5B3BTizyD/qjANqYWRCs2p5ri3hSpc3/CkI1SSa9aGmSIU+kC1//vKDG10G6XQAyopOAaaXUsVpfA9NI9/jZ77gDnXqSiFR9BpOSyOBMsMFQ18ZPJXk5sBP6qCD9Pg4z74QBI+MoUPdeFjZ/xgHD+6x39cgH7++Ab+ERaocm0hOwAAAABJRU5ErkJggg==',ps:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEUAQJj8/f0AOZMlV5wZUJnR2+Z3lrhPdqmOqMXl7O9oirQmWqA3ZqPZ4+ibssuzxtZDbKQzY52nu9Bbg6/F0t0AKIqCmsG/0N4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAu8N9RAAAAQHRSTlP///////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAikUvCwAAAk9JREFUeNrtmNuSgyAMhiHUcFDBQ7v7/m+6IKLgaWvlYmfWXHTaUT9D8pOEEnLbbbf9QQP/CflwkA3mgUWn2oxQeFBrteYj8zIZCPUmjWI5/PQejmbUY3QzE9Baxx0tI5DSor+EXAMpfVZZPXSG1skPAxkDJerwVWcBqtdLhO8CyHVgCcCmHxyux5BZRj0lOw8QithFyArUuYFF7iUPIc0KrOC6bBIgzw1U/w/Y//mksMzADDslBYqPdvIBkF0vDmVcD/FcE4BhSHCfCw/Nhy1gHLqUISQFEq6Luu6aM7QwFDVaUhoDWZjtIBh5c3yy9zAcwi83gBbAKmeMTNTfPOQhVAsP7aVW6acMjXqcHY/GJ/tMJeQMSYFc16spohDtDm540QOfye0JkNBtM3wL6XTV6vTOGpMWQGR8zRhTHG4bIGI5CxJIgfM60WeERzpf8RqZhAbZEO0NoBTNmAnAyd8N/yKe1E0Q3GrJpg9KHaW1M5nM3tNaBQcYLpIy+O1lwrt4QctqazNSzpl9ecE6NabAKvjNRKIfuVW9YUqJbkpWcf/IStguT8qk2ROPzVIxR3hPhzBt8VX2NqUN7Ks4BiZ5GFdzVBbdvkOTqDcFdintWx0X2XCWq7gSQmuBqmE7wnbvcnsYwp79rVrPtrP1DA9qJHZVqoX3S/eGh5MavfQRUb3dEFw1q1MP3XEPIgFXHJGXcKYjNJ7pPHyGA+kcH4ItR3KuydhdY6suI6KaGsn8OmB9f7pFD8y9fgSnD+bxnwPrZ4GQSyfo22677bbP7Ae+oRMYTvQxZwAAAABJRU5ErkJggg==',globe:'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',pin:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEWl3uPX5/RYr+Ub4Igrmd9T6KMTu3hh862w2fMjlt9gs+gDr6w6oePG4/cAf78A/1x0vOoAf38AVf8Ao6MAqv8845VDpeN8wOwA/6p//39F45x8wesAAH8AAAADh9r+/v4D2ncMkuYBi+T+/v8C43oJ6IEA//9Vqv8Af/8Y3IQTktkp4Yw/f78um+EpmuJJqONQrOU14pMilt4rmuFVqqoAAP9///8w4ZB/f/8AVap/f3+RxOqKx+4A/wA7ouE6ouOC4yI+AAAAQHRSTlMeFFDjpl0DIf/S//90/wQDMgIDAwNzjf8DApA0AgD+//78/gX//wEDAu/yzAS01m//lPL4AwECsgIDAin/AY+oIFU46AAABBJJREFUeNqlmAl3ojAQgEmR4tVDrXuPNaSggBeIYj3q//9XO1C3LYEcuPN8PiXmM8ncMUAiuz6+kZtuo9WK41ar0b0x8EE/kc0xxENsisPLeUCp4zijEb5RGsyXOGO6uwb4BHB4Q9ioIAhtPOaDNYHsDxhnSkcVQun5AJt9PeAWYFmNe19mN/+JPjABchbi8lWeCUz0gTMwFlIeEhcH/JkmMIHDwhkpxFlXEyuAOyBqHhJbB9jpANmU6fCQuCAVui4DJ3CmIy2hc7hXAydwo8lD4rKsah7IeoSWNhyvvh+Px1VcJhq9nQL4Ct/4Ba6azxdprnhgAxI5cAsGx4s/cDlyzREfeY/hgH14KwJXz5ysOI/BPUmAe2CBnMcTAwP2EuCMU3H8XCFrTtEzCfAV5gUVN6uAdwXrnsNUDGTAYsWGM2kX9kxwmgi4hUeqXCC3RHpTNG5DcoTxs0DWxUO8FwLvoUvVOy7uGW37SQJsfAV+FwGPEq0UgNOiko8iYLMQFpknATbqA2MGniZQb8stfaCWUqTA1yJQy2ykSuHMRs+wzxKz4WODjuvx0UHqehrBQe56DEgxb6yV4UseHLLwRVUBtj3SD1+lQ6wgtrmk0pUG2A0GRC6JrgvneNfi8p4iBaDhvJXSfPvuA9celfNoX5r12MYIyhXCun1sNo/tdXkkeOSOsJToZ+VEL6tF3mCgKkU8EtQAGpudulha0hoLVBZLWXnYcnSBxNvr1Ie69VwpyQtK4oHmEp0F7kYHOIHfWkvkw4K4C9AritGLB5ptxbZnaADpYbPVb3y69BqTEQJ1OgtKejv9Xk9tOlUNgKwb5fJfpcl4dYDY7lGFyST1GvCJNOqgyfRrdvS7KVk7daKM8s4hkehFqBHpJcYURKaDGul59YETPusrnFh9bzMp1rNfu9qnqy6C9htCazixGijIBujEs+uuqmBT5dKZj+yvBFa6tFQjKmDm0hzRafD9bC3gdsOHWvobkv8AlvQiCqvaQPbKvrq0ExDZ3aEU6O2TW5RBQS/oxIMTPk1+1nI9tr29PX18YZ/tGprMRyJGbsJ0gCf74R1k2NYwStMw9D9X6IdhmkbDoW28s25tTwH0fmQs24pC039xXfclk85liU4n/5o99v0wsuyM+oPJgPh/zIpMPyONP+VS4AVfHuVcM7UYgCcGeogzi6x8svlvgWN+xDUtAsL21vOM0C1NyiTbtNOpGnlxQ+P0UwB8gMgdV0snCDqCITeCBzHQFMx6yV+VYoqBnkdSVzRP9E+4ZU/YL6M1W+FYn4maDi0mVgquEZF2FOZmI8Xm5oi2aIPUbFDs/KE1TE3fv9g1B8pQY99Mh1Y+1z6pfDm5HDGxLetXlIamiex3wY9hGv2yLJvAxfVK0/8CRArvEGvl1GAAAAAASUVORK5CYII=',pic:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEXNzc9xcXFnqJus2Z7GzdBcdX9VVapmfYdPwN6ksLa9ycliuFt/k5a2traM09Tt7e0AAABTbnlFoUkqtvVOwfeC1fr08vLS19lVcXxMsFBlumlke4Vje4RddYB70vY9nUFpyvVHvvX98nNBnkN0wopgrWNbd4Jzys5txbE9nDxXtWlXtZB4i5NBnTtQqml5wX2bqa/m64b///8csvpVqqrT5pP373sAf38/f390h5GClJsAAH9Otq1sgot+kJit26gL2fXpAAAAQHRSTlMYAuz//9QDuf//F/9aDv//AP7////////+///u09T///////////3//////2///////wH/A///AgSHZgL/tGv/p+VRZAAAAsxJREFUeNrt2GlbqkAUB/AxrW7dbRhAHVAC9bKquZteze//rZoFZFMUmXf2f8yKp/l1zhFfeAAUHHCnYO1DBPVRi8AF+ZpV5SjwxMH/8HW47zx2K+Wx8zwEhIL0aajbbQGx9SFcQ7CAG1uS2lLlEMLewCcAP23GVa2PkfYnBEAnP7RfWpXzQhhJB2BIG241BaRFmx6CDql20vwrIM0JmVuHddwSA7ZYzzqZpjBQ+gYV2ZJLx5KVs6A1l2/I3DoPyjflXsA5e1wATUtR8kcV5cTVH4fp9HAZVPKHlTAZr0czvQ5USOcWe2bfo6TmseyteuRxmF8FKnFV6d/isleswt5SLgdmYlkha5kRSK9Z5q1gVClxl5Rb9epsJFVBGoe/KPyACFBxltNpPfz7y+AOoeB6+zK4G/XRKBAHWoim76iGkZyBaRjpC1eD4xEDkaGq6lEw1TB5suC2UWkVO49ViLyAA6wyQ1UTYrpYUz0PknMOiuK56slEOidp6YUgb5g3barFoXWS50Iw8FBcop8FTrMFoOr0USLeQ/LgAGO3LGigFIiQE59zEcLILQkGo7Q3Gh+POQjTOGXApuuhTOKmfQYiP/+CF1T47y0L0jcMHyAvEKNBwnM1zS0NjpMNUzFu2v2paZpTEuRvGAPHoB/dPI7GYpQEUZ90FRw9Igbh/LinDUqDiNwxOJHw3hmEIBljOZCM0U+D2IgbpvlTEiQ14lTovWPEnjYoC5JkRDdu+CYwVyJOerdUmBcrgvmmcUUwWyLGfsUK82LVlgvGeBuYH6MvGIybPg8i760ouX/APf/9LKihcWGJWjbvNFr9++OtcLAtNUQuMZ7Frlke+CKoIWIR1OCLoN9duraaVF9VTeiqyn4F8JcuCYu+Zes+vS1o3advYA3ANdx2bQEbSdsm9bGV6RqC7b5TOftPWpzYpe4iWjvPxKydZ/e8uheZL94R8v5E2U2fAAAAAElFTkSuQmCC',snap:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEWvrh3OzR7//2f9/Kb7+2D9/tQeHhZWVlmpqqNvcBI8O0L//z/q6uX8/Hj//6rExbm+wLPBvxr9/nd8fIC/vz8/QAiAfxaqqlWDhX7/vz//qlX9/Yj+/QH+/v4AAAD7+1f7+GgKCQYVFRD9/Sr+/vz6+1FYWAw3NgXKyce1tq+IiBZJSQv7+nD//wAoJwMlJSjZ2dX8/Iz8/ImHh4erqhk1NjhGRknt7BmYmJPV1SWVlhhmZhBqamp3d3jo6CPi49w4g4dbAAAAQHRSTlP//wJY0in//////wT/kwP///95/wT//wP/BAOq/v8A7On///4Ltv///////7EB////do7/////////////////9d/oWwAAA7hJREFUeNrlmWt7ojwQhgMIeKi17Z7eg4TOQEEBQURRPP7/f7WBrrtugRBarms/7POVeDvJJJPkCaE/JC8otVUlHveC4FlQrGkQKyr79Ui+csiVR6ka90xr2laWZQZPdgG4BY6o+v87aFeZY5X+ewO0F1T5AC6P01Towr4CGW/1IVyBXL0SGXDRBY8Rx/bILoByJ7wiRjkH3lOlEx5LjUL/o0Re2Oa0Iz3bC5l8puNpZwqoTKhqdgc0VTaGK6s7oBVTYveaWknewC3keFJT255NGlKy3buAQ/14Oh31IYK73/L7bBP+nFmHqPeXxg9d+jqEhNtnhcQ84AHSn7RXTVI4WLxBJAGnuz7sjJJ26HO6HZCX+n/zYW5U6AH8euALBzio5hnGHAb1i6UeKEFi1CiBx9o01wP9jVGrjdseuK7r8GunSWugwwmQhei0BVrhJx7wFG5bAjOc84B9zFoCCc54wBmSlsA18IGw7hpI/j7g+k9nWeIDJ/j45yY2cdyBNM2qivVN2YbszBo6pBlIINI1CEPgRjgHRNgcN6XclIF5lbn0k4TLY8TXFkO/BHy7z3vYN4Q1x0EJ+Px2q3MgTZYitGUyBGdbApYPDmsfUJ814nQEn1RkueokIu1DfGjqbLiXKqdN9dHm7KZ8YOqea+ZhzVnJi/hAzZu2AzpDPnDotANK/IWSLxWpFdCJ7vjAu8hpAyRNAbLyUF0Ra6YNps3zWsezKNDyUWCpLDXfEgQ6MBFZejNwLBEgW8yC5aEPzrkZKLk4Fy82rtQAlA6wmYiXr9kGBlI98PGrj9o/RislrOZ4pBroIaa7i9FSl12K6FUCD/BgvEuTm7p9C5RC7dPsrjVudtLCrHoMzweNbXnJXBzWT/QItEFWm+UzOXzR6q8T5etF6A/W54aJfeYf128Vla99zxVLj2Ce6uWSN5zF1wtWbVK9iuKaHocRYrQ5VtaI5XGTfx3qKUpihyUvZJf3/d47hHAszcu7I4bFV8d191WXx4B3nScYvcn5PALupT4gfA8j8+F0uQ0P/IzvYpAmW8kDbbe8rrIIPX5zSyGNvlJ2AExPTCmC02SLWKqAzTKVWAI0dP1mlyW3WWgsYARZ0+12KtIupt1bVZ+79KrGdNSp3WeqCzaG37o0JO9zy/ReKC9CGSksU2qPujF1V1S2f9nOHx5HM6aL343xj4XXU4rXhJ/WvUzV1fu9dstc2dfHgOvjwj2LM37pWe8J7oXhcsBvQCqP8r4r8bjd68fTk5Ib9iP7yvkOZFPXtu/12icAAAAASUVORK5CYII=',tg:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEUArez9/v4Ms+8AAAAYseguuOiN1+zN7PItt+ZPw+m05PAotugwtuVuzOva8fMA//8Sruj///oAf/9Vqv9/f/8Aqv9OveRDu+JCvehOw+Nxx+N70esAAP9Vqqppx9cAqqqj3u7//9A+t9wxt+FYwN6N2tq26NfO2tT/6b///3///7AAf38/weFHvN56yd7Ozuba2uz/39//4uIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB1YcZdAAAAQHRSTlP+//gAyP7//6r//8mT//8ByQICAwIDT3T/Ujb/AQMyA/8FaHNWIxcRDAIFAnB2RxUOCAkAAAAAAAAAAAAAAAAA4VR3gAAAAmxJREFUeNrd2XuTmjAQAPBNlpCEN+j5rqd3be/Rd7//h2tAuSKEg8D2n+6Mzjjib9ZkDWYDeImFeXzaRir0soyPjizzQhWtPpsPf7hCUD2nKT5vVX0ZjI03WG0R7xrgEvFj6ABZ4HCHd3kNLjGPZnBXc42H9AIu8Uc4k6vI6FzkJZgWvyg8I6pyHAHvUZF4Rvxm5hoWuCLyzDjucAHpk6ACzZd+KQDXZJ4RdwgvHiUYIRyBMLj3Cl85pQjfISIF+QOEtGAEGTXIaUEFtHPCQ2rQ+69BoQUhKPaSMaYJwOp6HbAqJEmGwpfsGgmfD9bJ9WfoIvJYsmYE80Dhs1b4c8A4YJ3YTwaFnzBL6Ing5sTsISaBN/PK5Ab+vuDuoNgn7WmI+6tmEGzPq0mv4XWrZgDUgaVK4pvXfDzI97LFJbrlsXh8ht0aZqfyQv/9qukDddBTcv5A1dhBIbtcICxet2qsILcU8GWw2nlLmAiW6fGuZ6manq/c+t3GYPe6a03vpHDtBzejx60Dq8GlsA0qWXK6fkgkY5aGwZ/e21vCutZwZxDqdwObJ2EC2F9J1kkevWJLG+jPAG1zbFkaXG5S/qiqcbnrbeSIqnEA+ZilwflGL4eqxvmvyH6gapzBZpI+BdgcSU2SYXl/SPqHcBJokjRkIghB4Bv9zi6Admv2D/YptEG/1yMHFXjUG3DiFsEjdRPjEda04JG+EZRTt6rwgRI8IqQ/OWG7Ly8oG5JQNSQPhC3TddkyxfTLmbapi0t8Imk7q/N9XjfGfyvKxjhJ617tsMgbhwvFpMMF6DtcqI8/VtXxhzfl+ONQH3/8AcylGmenxirdAAAAAElFTkSuQmCC',link:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEUGRnH9/f0AOmcAAABQe5lVgJ0ZVHvQ2+MyZolbhKC2yNWIproaVXybtMWovczF093b5OoAAFUAVVUaVXwnXYEzaIlkhqB1mLDk6u8AAH8AAP9Xf5pgiaQUUXogWH4qX4NXgptagqGSrsF/oLYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADVUeQAAAAQHRSTlP+//8A///+//////+j/////wMDwXiGNP//AgEm/57//ykp//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAI5F7UAAAAmFJREFUeNrdmdmWgyAMQCMoILhNNzv79v//OCpo0dpWSJ4mDz2l53BLyAYBeC9PnH8d9xAt++PXAOkEhk9+KgApxYmPwJdnfhCAFnHgzy8D8IkXQCJFrzXwHRWvJ+447PgByOTAd8BPgg4oTp3KBRBKweEVSOUVjrTAI+xpgcS4fymMXT4JaKDaqpZSl7kgQWZ1MkmlsEimdDITg+SlyVIkJguwLLmWJp7I8mlZpTFVMw7QPK06l+mcJpV2/MNwvDc2OVBpf4my9bR/qTebWWLFEPZN55Ot1jF2aVZ5bt15+BLFnHeJ4+GPygidtcdjyrROS1YNdo+pZfosR16v5/nDfjcYV2S+fQzDA2f+44CD49QU8aw8v6kYnuf2Uw2DlqF5mdtP7a92ixXEfd5bErSFLG0SLVbiL5vZexxu1E+zR7w6MF+JW/qO/M8wnnzES1lYPvXjzR8v9A/1t5vr25i5lvoseWNm3ZwJPx/xRBgP6rv7N4VIzsIC7Davz49Jk24O4dqvl9f6OiRs5tkUou/zQlJK66WQUH9bBVZehCg8z21h6dUMJM86rasZvzN7g8AC4ePsx6886xik9guPaI3y4zeiqNvS2MwvERd7hy/RZa6FHUZeE3PsWDnqhubTFUecnalC89/yNmInl1O0unoZyevm/7h6ktnj+XTdyRnKt/tTW2VMOQ4QPBDNyh0HFX9CXvFS5E3RzHGa4OZZXXB1RnLXFnmppayrVgHV9Z20GfCvhbxVRd5MI2/30TYk3zl9y5S+qUvddqZvjNO37mkeF94vjwv2+eMb9/zxPT5//AHAXhVU6mLqmAAAAABJRU5ErkJggg==',fb:'iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAwFBMVEUjNF6kpLNCUHRXXJeEjJ9/i5rg4N4oN2J7hJn/6dQ/UnS2yLa+wccQIU8AAADp6eUHGUn29e5OWnq3vMMcLVkAVVVVVVX///whMl0jM104SG6QmKgqOWIyQmiKkKQ6SW6nrLdaZYIAAFUuPWbFyMwAAP9LWXt/f38AAH8APz8oOGIhMV1NW3wdLFk/Pz88SXE5R2zl5eUA//8lNV9TYH5wepLQ0NAAAD+FkJyvs73V19cACDxAT3VVYX5zeZIADUAnCPOwAAAAQHRSTlPoEWcc/xb/av8GRA7//gD//v///8oDAwXT81D/qo0Zaf//A5f/AUUCAgTKez27BDn/CgGu//8LBBb///9HPRv/7Sbu4gAAAzlJREFUeNq1mWl74iAQx9Fa2z0gJI3mMCZe67oeVdej1R77/b/VEqIxGphgivM8+sLgzwGGYeYvIjJr9uL3cBj1x66HmXnuuB0Nw/jTl6b0a0jyeYO9lv7ExtwoTV6xzSZz5zBAHRiP/ugjLDG7P5UikRjn+Mw3iuVmPzhiZB74i+EiGxcaihw+uAjIlttXwHEvh3w4DOyR1wArW3BPeiCQzeBdHccW2fYJ+SsH/iakja+0Nv+aGNgklRW4tUIng+3ZQmaAdyR0cQmz77PxgzL+fZbiYTwOMz6i0/qB/tGM5YmV0zqidH8rLoTz1o+tTqfTqm0sL4+0t+leH4E9Bwg/uugYZmr1n5sccZXG4wH4DMQLxS3TNDJm7qggev5kgQ3iS+OF4qczHAPmPaT4/bAxHDgir8B8Wxc8w7So4GdDhjkCGyQA1u+SZxhINJsgiUbEeUP5Ack7aAzEKzPlxBg4+gbkKzo4AU2jLtkTHjvOKAE+kwjgefuTa7WF5yFrY0mmU2Uo7uEScnCR2dw32VFJhroOOx+IxY8PHTkrnXHdK8pEPoPFHtpKQHNQnHfiNWySD6wGfKKFufGONNEL6esC8gOIyBJMWW8Z4D9wT7iLDlvDufS51e12rdppDdddbtDezBlwIn2659kqc4YT6wLACUHOTPp0YIjMtADgjKBQ/nRgCoFraHMqCMgL1wNZhkCRXg+rCIjCEmuI2wi4m0rsMg4QcHk+tph1Ut6+ldgCAroICNOrT0qcPlFBdXTdWeZArBWIbwDUPWVPN9DVOmUWNoFeYID6eoFtKDmUAVZZ+tIIjNNXqNfDCnQFlACyK4A86AROwGu0BDC+Rpf6gPyi116KaC+W1Mu5Yg95OadccCoAjwUnWBKrA48lcUHRfoWHadEOtRVXANO2gvUr3+Wdniow2/hArZm6h5nWDGoeVYHnzSPQ3ioCL9pboAFX9fCiAY8lgpUMeLQBAMxJBCwit2Nxr7frJLaryYECEUMqs0DySnoZC2SWrwhBrlAI4lLVuJRU9SmWquJZ/9AqppWR+ygo93Ft0dcpSOqXTG8g6uqXnVWFcV9ZGD9K91N90v0N/lz4wt8f/wGOwnQCl9/ItgAAAABJRU5ErkJggg=='};
const pick=t=>/steam, xbox/i.test(t)?'globe':/^steam sales/i.test(t)?'steam':/minecraft/i.test(t)?'mc':/pinterest/i.test(t)?'pn':/tiktok/i.test(t)?'tt':/instagram/i.test(t)?'ig':/roblox/i.test(t)?'rbx':/psn|playstation/i.test(t)?'ps':/xbox/i.test(t)?'xbox':/facebook/i.test(t)?'fb':/snapchat/i.test(t)?'snap':/telegram/i.test(t)?'tg':/openstreetmap|flightradar|\bmaps?\b|location|flight/i.test(t)?'pin':/photo|picture|image|exif|color|JPG|higgsfield/i.test(t)?'pic':/virustotal|urlscan/i.test(t)?'link':'globe';
const logoImg=(text,to,cls)=>{const i=el('img',cls,'',to);i.src='data:image/png;base64,'+ICONS[pick(text)];i.alt='';return i};
document.querySelectorAll('.go').forEach(b=>logoImg(b.textContent,b,'ico'));

// Top 10 lists for Roblox and Steam. Open each time the site is opened, and can be closed
const CHARTS={
  roblox:{title:'Roblox: most played now',more:'See all on Roblox Charts ↗',all:'https://www.roblox.com/charts',link:g=>'https://www.roblox.com/games/'+g.place,shape:'width:76px;height:76px'},
  steam:{title:'Steam: most played now',more:'See all on Steam Charts ↗',all:'https://store.steampowered.com/charts/mostplayed',link:g=>'https://store.steampowered.com/app/'+g.id,shape:'width:110px;height:auto;align-self:center'}};
document.head.insertAdjacentHTML('beforeend','<style>.fold summary{display:table;cursor:pointer;list-style:none;font-size:1.05rem;font-weight:400;margin:26px 0 4px;background:var(--card);padding:4px 12px;border:1px solid var(--ink);border-radius:4px}.fold summary::-webkit-details-marker{display:none}.fold summary::after{content:" ▸ Open";font-size:.85rem}.fold[open] summary::after{content:" ▾ Close"}</style>');
function drawChart(k,to){
  const c=CHARTS[k],d=c.data;to.textContent='';
  if(!d?.games?.length)el('p','chip','Couldn’t load these games right now',to);
  else{
    d.games.forEach((g,i)=>{const a=el('a','box card','',to);a.style.marginTop='8px';a.href=c.link(g);a.target='_blank';a.rel='noopener';
      if(g.image){const p=el('img','','',a);p.src=g.image;p.alt='';p.loading='lazy';p.style.cssText=c.shape}
      const t=el('div','',(i+1)+'. '+g.name,a);el('small','',Number(g.players||0).toLocaleString()+' playing',t);
      if(g.peak)el('small','','Today’s peak: '+Number(g.peak).toLocaleString(),t)});
    el('p','note','Updated '+new Date(d.at).toLocaleString(),to);
  }
  const all=el('a','chip',c.more,to);all.href=c.all;all.target='_blank';all.rel='noopener';all.style.cssText='display:inline-block;margin-top:8px';
}
async function chart(k,page){
  const c=CHARTS[k],fold=el('details','fold','',page);fold.open=!c.closed;
  el('summary','',c.title,fold);
  fold.ontoggle=()=>{if(fold.isConnected)c.closed=!fold.open};
  const to=el('div','','',fold);
  if(c.data)drawChart(k,to);else el('p','chip','Loading…',to);
  if(Date.now()-(c.got||0)<3e5)return;
  try{const r=await fetch('/api/'+k);if(!r.ok)throw 0;c.data=await r.json();if(c.data.games.length)c.got=Date.now()}catch(e){}
  drawChart(k,to);
}

// Local news, at the top of the News tab
let localData=null,localGot=0,localPlace=get('newsPlace')||'',localAsk=0;
function drawLocal(to){
  to.textContent='';
  if(!localData){el('p','chip','Couldn’t load local news right now',to);return}
  el('p','note','Showing: '+localData.place,to);
  if(!localData.items.length)el('p','chip','No recent local stories found',to);
  localData.items.forEach(s=>{const a=el('a','box card','',to);a.style.marginTop='8px';if(/^https:/.test(s.link)){a.href=s.link;a.target='_blank';a.rel='noopener'}
    if(/^https:/.test(s.image)){const p=el('img','','',a);p.src=s.image;p.alt='';p.loading='lazy';p.onerror=()=>p.remove()}
    const t=el('div','',s.title,a);el('small','',(s.source||localData.via)+' · '+new Date(s.time).toLocaleDateString(),t)});
  el('p','note','Headlines from '+(localData.via||'Bing News'),to);
}
async function loadLocal(to){
  const n=++localAsk;
  if(localData&&Date.now()-localGot<9e5)return drawLocal(to);
  to.textContent='';el('p','chip','Loading…',to);
  try{const r=await fetch('/api/local?q='+encodeURIComponent(localPlace));if(!r.ok)throw 0;const d=await r.json();if(n!==localAsk)return;localData=d;localGot=Date.now()}
  catch(e){if(n!==localAsk)return;localData=null}
  drawLocal(to);
}
window.xNews=to=>{
  el('h2','','Local news',to);
  const i=el('input','q','',to);i.placeholder='Wrong place? Type your city, press Enter';i.setAttribute('aria-label','City for local news');i.value=localPlace;
  const list=el('div','','',to);
  i.onkeydown=e=>{if(e.key!=='Enter')return;localPlace=i.value.trim();set('newsPlace',localPlace);localData=null;loadLocal(list)};
  loadLocal(list);
};

// Steam deals and Wikipedia on Today. Both start open; tap the title to close
const fold=(title,to)=>{const d=el('details','fold','',to);d.open=true;el('summary','',title,d);return el('div','','Loading…',d)};
const outLink=(text,href,to)=>{const a=el('a','chip',text,to);a.href=href;a.target='_blank';a.rel='noopener';a.style.cssText='display:inline-block;margin-top:8px';return a};
let dealData,wikiData;
// Cards that swipe sideways, three to a page. wide = a landscape picture
function gameStrip(to,items){
  const row=el('div','swipe','',to);row.style.cssText='display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;padding-bottom:6px';
  for(let i=0;i<items.length;i+=3){
    const page=el('div','','',row);page.style.cssText='flex:0 0 '+(items.length>3?'88%':'100%')+';min-width:0;scroll-snap-align:start';
    for(const g of items.slice(i,i+3)){
      const a=el('a','box card','',page);a.href=g.link;a.target='_blank';a.rel='noopener';a.style.cssText='margin-top:8px;height:112px;overflow:hidden;align-items:center';
      if(g.image){const p=el('img','','',a);p.alt='';p.loading='lazy';p.style.cssText=(g.wide?'width:104px;height:49px':'width:64px;height:86px')+';object-fit:cover;flex:none';p.onerror=()=>g.backup&&p.src!==g.backup?p.src=g.backup:p.remove();p.src=g.image}
      const t=el('div','','',a);t.style.minWidth='0';
      el('div','',g.title,t).style.cssText='white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600';
      const line=el('div','','',t);if(g.off)el('span','',g.off,line).style.cssText='background:#2bb8f5;color:#000;border-radius:10px;padding:1px 8px;font-size:13px;margin-right:6px';
      if(g.was)el('s','',g.was,line);
      el('div','',g.now,t);
    }
  }
}
const steamCard=g=>({title:g.name,wide:true,image:'https://cdn.cloudflare.steamstatic.com/steam/apps/'+g.id+'/header.jpg',backup:g.image||g.small,link:'https://store.steampowered.com/app/'+g.id});
const usd=v=>'$'+(+v).toFixed(2);
const epicCard=d=>({title:d.title,wide:true,image:d.thumb,off:+d.savings>=1?'-'+Math.round(+d.savings)+'%':'',was:+d.savings>=1?usd(d.normalPrice):'',
  now:d.releaseDate*1000>Date.now()?'Coming '+new Date(d.releaseDate*1000).toLocaleDateString('en',{dateStyle:'medium'}):usd(d.salePrice),link:'https://www.cheapshark.com/redirect?dealID='+d.dealID});

// One search for Steam and Epic, on sale or not
function gameSearch(to){
  const box=fold('🔍 Search Steam and Epic games',to);box.textContent='';
  const input=el('input','chip w','',box);input.type='search';input.placeholder='Game name';input.setAttribute('aria-label','Game name');
  let ask=0;const out=el('div','','');
  const go=async()=>{
    const q=input.value.trim(),n=++ask;if(q.length<2){out.textContent='Type at least 2 letters';return}
    out.textContent='Searching…';
    const json=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>null);
    const [steam,epic]=await Promise.all([json('/api/gamesearch?q='+encodeURIComponent(q)),json('https://www.cheapshark.com/api/1.0/deals?storeID=25&pageSize=30&title='+encodeURIComponent(q))]);
    if(n!==ask)return;out.textContent='';
    el('p','note','Steam',out);
    if(!steam?.games)el('p','chip','Couldn’t search Steam now',out);
    else if(!steam.games.length)el('p','chip','No Steam game found',out);
    else gameStrip(out,steam.games.map(g=>{const c=g.currency,m=v=>new Intl.NumberFormat(undefined,{style:'currency',currency:c}).format(v/100),off=c&&g.was>g.price;
      return {...steamCard(g),off:off?'-'+Math.round((1-g.price/g.was)*100)+'%':'',was:off?m(g.was):'',now:c?m(g.price):'Free or no price yet'}}));
    outLink('More on Steam ↗','https://store.steampowered.com/search/?term='+encodeURIComponent(q),out);
    el('p','note','Epic Games (US dollars)',out);
    const seen=new Set();
    if(!epic)el('p','chip','Couldn’t search Epic now',out);
    else if(!epic.length)el('p','chip','Not in this price list. Try the Epic store button.',out);
    else gameStrip(out,epic.filter(d=>!seen.has(d.title)&&seen.add(d.title)).map(epicCard));
    outLink('More on Epic ↗','https://store.epicgames.com/browse?q='+encodeURIComponent(q),out);
  };
  button('Search',box,go);input.onkeydown=e=>{if(e.key==='Enter')go()};box.append(out);
}

async function dealsList(to){
  const box=fold('Steam: popular games on sale',to);
  try{if(!dealData||Date.now()-dealData.got>9e5){const r=await fetch('/api/deals');if(!r.ok)throw 0;const d=await r.json();if(!d.games.length)throw 0;dealData={...d,got:Date.now()}}
  }catch(e){}
  box.textContent='';
  if(!dealData)el('p','chip','Couldn’t load the sales right now',box);
  else{
    el('p','note','Top selling games on sale. Swipe left or right.',box);
    gameStrip(box,dealData.games.map(g=>({...steamCard(g),off:'-'+g.off+'%',was:g.was,now:g.now})));
    if(dealData.soon?.length){el('p','note','Popular games coming soon on Steam',box);gameStrip(box,dealData.soon.map(g=>({...steamCard(g),now:'Coming soon'})))}
    el('p','note','Checked '+new Date(dealData.at).toLocaleString(),box)}
  outLink('See all Steam sales ↗','https://store.steampowered.com/search/?specials=1&filter=topsellers',box);
}
// Free game tracker, shown right under Epic's free games
let trackData,trackClosed=false;
window.xFree=async to=>{
  const d=el('details','fold','',to);d.open=!trackClosed;el('summary','','🕹️ Free game tracker',d);
  d.ontoggle=()=>{if(d.isConnected)trackClosed=!d.open};
  const box=el('div','','',d);el('p','chip','Loading…',box);
  try{if(!trackData||Date.now()-trackData.got>9e5){const r=await fetch('/api/tracker');if(!r.ok)throw 0;const j=await r.json();if(!j.at)throw 0;trackData={...j,got:Date.now()}}}catch(e){}
  box.textContent='';
  if(!trackData)return void el('p','chip','Couldn’t check free games right now',box);
  const games=trackData.games.filter(g=>!g.until||g.until>Date.now());
  if(!games.length)el('p','chip','No popular paid games are free right now',box);
  games.forEach(g=>{const a=el('a','box card','',box);a.style.marginTop='8px';if(/^https:/.test(g.link)){a.href=g.link;a.target='_blank';a.rel='noopener'}
    if(/^https:/.test(g.image)){const p=el('img','','',a);p.alt='';p.loading='lazy';p.style.cssText='width:110px;height:62px;object-fit:cover;align-self:center';p.onerror=()=>p.remove();p.src=g.image}
    const t=el('div','',g.name,a);el('small','','Free · was '+g.was,t);el('small','',g.stores+' · '+Number(g.people).toLocaleString()+' people claimed or viewed',t);
    const when=el('small','','No end date listed',t);if(g.until){when.dataset.end=g.until;when.dataset.label='Ends in '}});
  const n=el('p','note','Checked '+new Date(trackData.at).toLocaleString()+'. Data from ',box);const s=el('a','','GamerPower.com ↗',n);s.href='https://www.gamerpower.com';s.target='_blank';s.rel='noopener';
};

let freeData;
async function freeList(to){
  const box=fold('Steam: paid games free to keep',to);
  try{if(!freeData||Date.now()-freeData.got>9e5){const r=await fetch('/api/free');if(!r.ok)throw 0;const d=await r.json();if(!d.at)throw 0;freeData={...d,got:Date.now()}}}catch(e){}
  box.textContent='';
  if(!freeData)return void el('p','chip','Couldn’t check free games right now',box);
  const games=freeData.games.filter(g=>!g.until||g.until>Date.now());
  if(!games.length)el('p','chip','No paid games are free on Steam right now',box);
  games.forEach(g=>{const a=el('a','box card','',box);a.style.marginTop='8px';a.href='https://store.steampowered.com/app/'+g.id;a.target='_blank';a.rel='noopener';
    const p=el('img','','',a);p.alt='';p.style.cssText='width:110px;height:52px;object-fit:cover;align-self:center';
    p.onerror=()=>{p.onerror=()=>p.remove();p.src=g.small};p.src='https://cdn.cloudflare.steamstatic.com/steam/apps/'+g.id+'/header.jpg';
    const t=el('div','',g.name,a);el('small','','Free · was '+g.was,t);
    const when=el('small','','End date: check the Steam page',t);if(g.until){when.dataset.end=g.until;when.dataset.label='Ends in '}});
  const n=el('p','note','Checked '+new Date(freeData.at).toLocaleString()+'. End dates from ',box);outLink('GamerPower ↗','https://www.gamerpower.com',n);
}
const win=el('dialog','','',document.body);
async function readWiki(a){
  const title=a.titles.normalized;win.textContent='';
  el('button','chip','Close',win).onclick=()=>win.close();
  el('h2','',title,win);const body=el('div','','Loading…',win);win.showModal();win.scrollTop=0;
  try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&format=json&origin=*&titles='+encodeURIComponent(title));
    const text=Object.values((await r.json()).query.pages)[0].extract;if(!text)throw 0;body.textContent='';
    text.split('\n').filter(l=>l.trim()).forEach(l=>{const h=l.match(/^=+\s*(.*?)\s*=+$/),p=el(h?'h3':'p','',h?h[1]:l,body);p.style.marginTop='10px'});
  }catch(e){body.textContent='Couldn’t load this article.'}
  const src=el('p','note','Text from Wikipedia, CC BY-SA 4.0. ',win);outLink('Open on Wikipedia ↗','https://en.wikipedia.org/wiki/'+encodeURIComponent(title),src);
}
async function wikiList(to){
  const box=fold('Wikipedia: most read',to);
  if(!wikiData||Date.now()-wikiData.got>36e5)for(let back=0;back<3;back++){
    try{const day=new Date(Date.now()-back*864e5).toISOString().slice(0,10).replace(/-/g,'/');
      const r=await fetch('https://en.wikipedia.org/api/rest_v1/feed/featured/'+day),m=(await r.json()).mostread;
      if(m?.articles?.length){wikiData={list:m.articles.slice(0,10),date:m.date,got:Date.now()};break}
    }catch(e){}
  }
  box.textContent='';
  if(!wikiData)return void el('p','chip','Couldn’t load Wikipedia right now',box);
  wikiData.list.forEach((a,i)=>{const b=el('button','box card','',box);b.style.cssText='margin-top:8px;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer';
    if(a.thumbnail){const p=el('img','','',b);p.src=a.thumbnail.source;p.alt='';p.loading='lazy';p.style.cssText='width:76px;height:76px;object-fit:cover'}
    const t=el('div','',(i+1)+'. '+a.titles.normalized,b);el('small','',Number(a.views).toLocaleString()+' views',t);if(a.description)el('small','',a.description,t);
    b.onclick=()=>readWiki(a)});
  el('p','note','English Wikipedia, views for '+String(wikiData.date).slice(0,10)+'. Updates daily.',box);
}

// 10 words a day to learn a language, explained in English. The day follows the phone's own clock and time zone
const WORD_LANGS='en ar bn zh ceb cs nl fil fr de el he hi hu id it ja ko ms fa pl pt ro ru es sw sv ta th tr uk ur vi'.split(' ');
// Epic Games sales: swipe sideways, three games a page
let epicData=null;
function epicList(to){
  const box=fold('🛒 Epic Games: sales',to);box.textContent='';
  const end=Date.parse('2027-01-07T16:00:00Z'),left=end-Date.now();
  el('p','note',left>0?'Epic Holiday Sale ends in '+(left>864e5?Math.floor(left/864e5)+' days ':'')+Math.floor(left%864e5/36e5)+' hours ('+new Date(end).toLocaleString()+').':'Next big sale: no date announced yet. They usually come around March, May, July and November.',box);
  const out=el('div','','',box);el('p','chip','Loading…',out);
  const strip=items=>gameStrip(out,items);
  (async()=>{
    let why='';
    if(!epicData||Date.now()-epicData.got>9e5){
      let j={games:[],next:[],at:Date.now()};
      try{const r=await fetch('/api/epic');if(r.ok)j=await r.json()}catch(e){}
      if(!j.games.length){
        // US dollar prices come straight from CheapShark to this phone; the last good list is kept for bad days
        try{
          const r=await fetch('https://www.cheapshark.com/api/1.0/deals?storeID=25&onSale=1&metacritic=75&sortBy=Reviews&pageSize=40');if(!r.ok)throw new Error('error '+r.status);
          const seen=new Set();
          j.games=(await r.json()).filter(d=>+d.savings>=1&&!seen.has(d.title)&&seen.add(d.title)).slice(0,18).map(d=>({title:d.title,image:d.thumb,off:Math.round(+d.savings),was:d.normalPrice,price:d.salePrice,currency:'USD',link:'https://www.cheapshark.com/redirect?dealID='+d.dealID}));
          j.source='CheapShark';if(j.games.length)set('epicSale2',{at:Date.now(),games:j.games});
        }catch(e){why=e.message;const old=get('epicSale2');if(old&&Date.now()-old.at<864e5){j.games=old.games;j.source='CheapShark';j.at=old.at}}
      }
      if(j.games.length||j.next.length)epicData={...j,got:j.games.length?Date.now():0};
    }
    out.textContent='';
    if(!epicData){el('p','chip','Couldn’t load Epic sales right now'+(why?' ('+why+')':''),out);return}
    if(!epicData.games.length)el('p','chip','Couldn’t load the sale games right now'+(why?' ('+why+')':'')+'. Close and reopen your browser later.',out);
    if(epicData.games.length){
      const cur=epicData.games[0].currency||'USD',money=v=>new Intl.NumberFormat(undefined,{style:'currency',currency:cur}).format(+v);
      el('p','note','On sale now. Swipe left or right. Prices in '+cur+(cur==='USD'?'; your Epic price may differ.':'. Check the price on Epic before you buy.'),out);
      strip(epicData.games.map(g=>({...g,wide:epicData.source==='CheapShark',off:'-'+g.off+'%',was:money(g.was),now:money(g.price)})));
    }
    // coming free games are at the top of Today, so only coming discounts are listed here
    const soon=epicData.next.filter(g=>g.off!=='Free');
    if(soon.length){el('p','note','Coming soon on Epic',out);strip(soon.map(g=>({...g,now:'Starts '+new Date(g.from).toLocaleDateString('en',{month:'short',day:'numeric'})})))}
    el('p','note','Updated '+new Date(epicData.at).toLocaleString()+' · Sale prices from '+(epicData.source||'CheapShark'),out);
    outLink('Open the Epic Games Store ↗','https://store.epicgames.com/',out);
  })();
}

function wordList(to){
  const box=fold('📖 10 words of the day',to);box.textContent='';
  el('p','note','Choose a language to learn. Meanings are in English.',box);
  const pick=el('select','chip w','',box),out=el('div','','',box);pick.setAttribute('aria-label','Language to learn');
  const names=new Intl.DisplayNames(['en'],{type:'language'});
  WORD_LANGS.map(c=>[c,names.of(c)]).sort((a,b)=>a[1].localeCompare(b[1])).forEach(([c,n])=>el('option','',n,pick).value=c);
  pick.value=WORD_LANGS.includes(get('wordLang'))?get('wordLang'):'en';
  const dayNow=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
  let shown,ask=0;
  async function show(){
    const n=++ask,day=dayNow(),lang=pick.value;shown=day;out.textContent='';el('p','chip','Loading…',out);
    let d=null;
    try{const r=await fetch('/api/words?lang='+lang+'&day='+day);if(!r.ok)throw 0;d=await r.json()}catch(e){}
    if(n!==ask)return;
    out.textContent='';
    if(!d?.words){el('p','note','Couldn’t load these words now. Try again later.',out);button('Try again',out,show);shown=null;return}
    el('p','note',new Date().toLocaleDateString('en',{dateStyle:'full'}),out);
    d.words.forEach((w,i)=>{const c=el('div','box note','',out);
      const big=el('strong','',(i+1)+'. ',c),word=el('bdi','',w.word,big);word.lang=lang;
      if(w.say)el('small','','Say it: '+w.say,c);
      el('p','',(lang==='en'?'':w.english+': ')+w.meaning,c);el('small','','Example: '+w.example,c);
      if(window.speechSynthesis){const b=el('button','chip','🔊 Listen',c);b.style.cssText='display:block;margin-top:8px';
        b.onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w.word);u.lang=lang;u.rate=.8;speechSynthesis.speak(u)}}
    });
    if(lang!=='en')el('p','note','These words are made by AI, so check anything important. Listen needs a voice for this language on your phone.',out);
  }
  pick.onchange=()=>{set('wordLang',pick.value);show()};
  const check=()=>{if(shown&&dayNow()!==shown)show()};
  setInterval(check,6e4);document.addEventListener('visibilitychange',check);
  show();
}

// Trending movies, ranked by Simkl. Today, week and month share one section; the choice is remembered
let movieAsk=0;const movieData={};
function movieList(to){
  const box=fold('🎬 Trending movies on Simkl',to);box.textContent='';
  const bar=el('div','row','',box),out=el('div','','',box);
  const ranges=[['today','Today'],['week','This week'],['month','This month']];
  let range=ranges.some(r=>r[0]===get('movieRange'))?get('movieRange'):'today';
  const buttons=ranges.map(([key,label])=>{const b=el('button','chip w',label,bar);b.style.textAlign='center';b.onclick=()=>{range=key;set('movieRange',key);show()};return [key,b]});
  async function show(){
    const n=++movieAsk,key=range;
    buttons.forEach(([k,b])=>{const on=k===key;b.setAttribute('aria-pressed',on);b.style.background=on?'var(--ink)':'';b.style.color=on?'var(--card)':''});
    let d=movieData[key];
    if(!d||Date.now()-d.got>9e5){
      out.textContent='';el('p','chip','Loading…',out);
      try{const r=await fetch('/api/movies?range='+key);if(!r.ok)throw 0;const j=await r.json();if(!j.movies.length)throw 0;d=movieData[key]={...j,got:Date.now()}}catch(e){}
    }
    if(n!==movieAsk)return;
    out.textContent='';
    if(!d)el('p','chip','Couldn’t load movies right now',out);
    else{
      d.movies.forEach((m,i)=>{const a=el('a','box card','',out);a.style.marginTop='8px';a.href=m.link;a.target='_blank';a.rel='noopener';
        if(m.image){const p=el('img','','',a);p.alt='';p.loading='lazy';p.style.cssText='width:60px;height:90px;object-fit:cover';p.onerror=()=>p.remove();p.src=m.image}
        const t=el('div','',(i+1)+'. '+m.title+(m.year?' ('+m.year+')':''),a);
        if(m.watched)el('small','',Number(m.watched).toLocaleString()+' watched on Simkl',t);
        if(m.rating)el('small','','★ '+m.rating+' / 10',t)});
      el('p','note','Updated '+new Date(d.at).toLocaleString(),out);
    }
    outLink('See more on Simkl ↗','https://simkl.com/movies/best-movies/most-watched/',out);
    const lb=el('div','','',out);
    for(const [label,path] of [['week','week'],['month','month']])outLink('Letterboxd: popular this '+label+' ↗','https://letterboxd.com/films/popular/this/'+path+'/',lb).style.marginRight='8px';
  }
  show();
}

// Shortcut buttons at the top of Today. "More" pops up everything on the tab
const jumpWin=el('dialog','','',document.body);
function jumpBar(to,heading,first){
  to.querySelector('.jump')?.remove();
  const parts=[...to.querySelectorAll('h2,summary')];if(!parts.length)return;
  const go=part=>{jumpWin.close();if(part.tagName==='SUMMARY')part.parentNode.open=true;part.style.scrollMarginTop='16px';part.scrollIntoView()};
  const bar=el('div','jump','');bar.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px';
  for(const [label,start] of first){
    const part=parts.find(p=>p.textContent.includes(start));if(part)el('button','chip',label,bar).onclick=()=>go(part)}
  el('button','chip','More',bar).onclick=()=>{
    jumpWin.textContent='';el('button','chip','Close',jumpWin).onclick=()=>jumpWin.close();el('h2','',heading,jumpWin);
    parts.forEach(part=>{const b=el('button','chip w',part.textContent,jumpWin);b.style.cssText='display:block;width:100%;margin-top:8px';b.onclick=()=>go(part)});
    jumpWin.showModal()};
  to.prepend(bar);
}
// Tools gets the same buttons. New sections show up under "More" by themselves
setTimeout(()=>jumpBar(page,'In Tools',[['Calendar','Calendar'],['Weather','Weather'],['Translate','Translate']]));


// Player lookup: public Roblox and Steam info. Saved names stay on this phone only
let playerShown=null,playerClosed=false,playerAsk=0;
// green or red dot: how the player is right now. Checked only when the list is shown; no alerts, no history
const dots={},dot=s=>!s||s==='not shown'?'⚪':s.startsWith('Offline')?'🔴':'🟢';
function status(p){
  const k=p.site+':'+p.name.toLowerCase();
  if(!dots[k]||Date.now()-dots[k].at>12e4)dots[k]={at:Date.now(),get:fetch('/api/player?site='+p.site+'&name='+encodeURIComponent(p.name)).then(r=>r.json()).then(d=>dot(d.rows?.find(x=>x[0]==='Status')?.[1])).catch(()=>'⚪')};
  return dots[k].get;
}
function playerList(to){
  const d=el('details','fold','',to);d.open=!playerClosed;el('summary','','🔎 Player lookup',d);d.ontoggle=()=>{if(d.isConnected)playerClosed=!d.open};
  const card=el('div','box note','',d),site=el('select','','',card),name=el('input','q','',card),go=el('button','chip w','Search and save',card),list=el('div','','',card),out=el('div','','',d);
  for(const [v,t] of [['roblox','Roblox'],['steam','Steam'],['ow','Overwatch'],['tg','Telegram'],['snap','Snapchat']])el('option','',t,site).value=v;
  site.style.cssText='width:100%;font:inherit;padding:8px;margin-bottom:8px;background:var(--card);color:var(--ink)';site.setAttribute('aria-label','Game or app');
  const hint=()=>{name.placeholder=site.value==='snap'?'Snapchat username':site.value==='tg'?'Telegram username, like @name':site.value==='ow'?'BattleTag, like Name#1234':site.value==='steam'?'Steam profile link or custom URL name':'Roblox username'};hint();site.onchange=hint;name.setAttribute('aria-label','Player name');go.style.marginTop='8px';
  const saved=()=>get('players')||[],same=(a,b)=>a.site===b.site&&a.name.toLowerCase()===b.name.toLowerCase();
  const names=()=>{list.textContent='';saved().forEach(p=>{const row=el('div','','',list);row.style.cssText='display:flex;gap:6px;margin-top:8px';
    const open=el('button','chip',({steam:'Steam: ',ow:'Overwatch: ',tg:'Telegram: ',snap:'Snapchat: '}[p.site]||'Roblox: ')+p.label,row);open.style.cssText='flex:1;min-width:0;text-align:left;overflow:hidden';open.onclick=()=>look(p);
    if(!['ow','tg','snap'].includes(p.site)){const mark=el('span','','⚪ ',null);open.prepend(mark);status(p).then(d=>mark.textContent=d+' ')} // no public online status for Overwatch, Telegram or Snapchat
    el('button','chip','Remove',row).onclick=()=>{set('players',saved().filter(x=>!same(x,p)));if(playerShown&&same(playerShown.who,p)){playerShown=null;out.textContent=''}names()}})};
  const show=()=>{
    out.textContent='';if(!playerShown)return;const r=playerShown.data;
    if(r.error)return void el('p','chip',r.error,out);
    const top=el('a','box card','',out);top.style.marginTop='8px';top.href=r.url;top.target='_blank';top.rel='noopener';
    if(/^https:/.test(r.image)){const i=el('img','','',top);i.src=r.image;i.alt='';i.style.cssText='width:96px;height:96px'}
    const t=el('div','',r.title,top);el('small','',r.sub,t);
    for(const [label,value] of r.rows){const b=el('div','box note',label+':\n'+(label==='Status'?dot(value)+' ':'')+value,out);b.style.cssText='margin-top:8px;white-space:pre-line'}
    el('p','note',playerShown.who.site==='snap'?'Tap the card to see the page on Snapchat. This site does not check if the account exists.':'Checked '+new Date(r.at).toLocaleString()+'. Public info only.'+(playerShown.who.site==='tg'?'':' 🟢 online · 🔴 offline or hidden · ⚪ not shown'),out);
  };
  async function look(p){
    const n=++playerAsk;out.textContent='';el('p','chip','Searching…',out);
    let data;
    // Snapchat does not allow automatic copying of its pages, so this only opens the public page
    if(p.site==='snap'){
      const id=p.name.trim().replace(/^(https?:\/\/)?(www\.)?snapchat\.com\/(add\/|@)/i,'').replace(/^@/,'').replace(/[/?#].*$/,'');
      data=/^[a-z][a-z0-9._-]{1,13}[a-z0-9]$/i.test(id)?{title:id,sub:'Open on Snapchat ↗',url:'https://www.snapchat.com/add/'+id,rows:[]}:{error:'Type a Snapchat username.'};
      if(!data.error)p={site:'snap',name:id};
    }else try{const r=await fetch('/api/player?site='+p.site+'&name='+encodeURIComponent(p.name));if(!r.ok)throw 0;data=await r.json()}catch(e){data={error:'Couldn’t check right now. Try again.'}}
    if(n!==playerAsk)return;
    if(!data.error){const who={site:p.site,name:p.name,label:data.title},all=saved(),at=all.findIndex(x=>same(x,who));at<0?all.push(who):all[at]=who;set('players',all)}
    playerShown={who:p,data};
    // the Today tab may have been redrawn while waiting
    if(out.isConnected){names();show()}
  }

  const search=()=>{const v=name.value.trim();if(!v)return name.focus();look({site:site.value,name:v})};
  go.onclick=search;name.onkeydown=e=>{if(e.key==='Enter')search()};
  names();show();
}

// Countdown pictures. Sales get a drawn season picture; Overwatch uses its Steam picture
function thumb(group,name,card){
  const [icon,c1,c2]=[['Winter','❄️','#1e3a8a','#60a5fa'],['Spring','🌸','#166534','#f9a8d4'],['Summer','☀️','#c2410c','#facc15'],['Autumn','🍂','#7c2d12','#f59e0b'],['Halloween','🎃','#3b0764','#f97316']]
    .find(x=>name.includes(x[0]))?.slice(1)||['🎮','#111827','#6b7280'];
  const art='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="108"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="192" height="108" fill="url(#g)"/><text x="96" y="74" font-size="54" text-anchor="middle">${icon}</text></svg>`);
  const p=el('img','','',null);p.alt='';p.style.cssText='float:left;width:96px;height:54px;object-fit:cover;margin:0 10px 0 0;border-radius:3px';
  p.onerror=()=>{p.onerror=null;p.src=art};p.src=group==='Overwatch'?'https://cdn.cloudflare.steamstatic.com/steam/apps/2357570/header.jpg':art;
  card.prepend(p);card.style.minHeight='74px';
}
// This day in history, from Wikipedia
let histData;
async function historyList(to){
  const box=fold('📜 This day in history',to),now=new Date(),md=String(now.getMonth()+1).padStart(2,'0')+'/'+String(now.getDate()).padStart(2,'0');
  if(histData?.md!==md)try{const r=await fetch('https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/'+md);if(!r.ok)throw 0;const list=(await r.json()).selected;if(list?.length)histData={md,list:list.sort((a,b)=>b.year-a.year).slice(0,12)}}catch(e){}
  box.textContent='';
  if(histData?.md!==md)return void el('p','chip','Couldn’t load history right now',box);
  histData.list.forEach(x=>{const a=x.pages?.find(p=>p.thumbnail)||x.pages?.[0],b=el('button','box card','',box);b.style.cssText='margin-top:8px;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer';
    if(a?.thumbnail){const p=el('img','','',b);p.src=a.thumbnail.source;p.alt='';p.loading='lazy';p.style.cssText='width:76px;height:76px;object-fit:cover'}
    const t=el('div','',String(x.year),b);el('small','',x.text,t);if(a)b.onclick=()=>readWiki(a)});
  el('p','note',now.toLocaleDateString(undefined,{month:'long',day:'numeric'})+' in the past, from Wikipedia. Tap to read.',box);
}

window.xToday=to=>{
  chart('roblox',to);chart('steam',to);
  for(const [group,list] of Object.entries(EVENTS)){
    el('h2','',group,to);
    const live=list.filter(e=>Date.parse(e[2])>Date.now());
    if(!live.length)el('p','chip','No dates saved yet',to);
    live.forEach(([name,a,b,note])=>{const c=el('div','box note',name+(note?' ('+note+')':''),to);thumb(group,name,c);if(group==='Steam sales')logoImg(group,c,'mini');const t=el('small','',' ',c);t.style.display='block';t.dataset.a=Date.parse(a);t.dataset.b=Date.parse(b)});
  }
  freeList(to);gameSearch(to);dealsList(to);epicList(to);playerList(to);wordList(to);wikiList(to);movieList(to);historyList(to);
  setTimeout(()=>jumpBar(to,'On Today',[['Free games','Free on Epic'],['Roblox','Roblox'],['Steam','Steam: most']])); // waits until the whole Today tab is drawn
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

// Calendar: pops up with no animation. Holidays come from Google's public holiday calendars (through /api/holidays). Your marks stay on this phone
(()=>{
el('h2','','Calendar',page);
const open=el('button','chip w cal-open','',page),win=el('dialog','cal','',document.body);
document.head.insertAdjacentHTML('beforeend',`<style>.cal{width:min(96vw,440px);max-width:96vw;max-height:92vh;margin:auto;padding:10px}.cal .top,.cal .nav,.cal .pick,.cal .grid{display:grid;gap:4px}.cal .top{grid-template-columns:1fr auto auto;align-items:center}.cal .nav{grid-template-columns:44px 1fr 44px;margin:8px 0}.cal .pick{grid-template-columns:2fr 1fr}.cal .grid{grid-template-columns:repeat(7,1fr);text-align:center}.cal select,.cal .yr,.cal .txt{font:inherit;width:100%;min-width:0;padding:8px;background:var(--card);color:var(--ink);border:1px solid var(--ink);border-radius:4px}.cal .arw{border:0;background:var(--ink);color:var(--card);font-size:1.2rem;cursor:pointer;clip-path:polygon(35% 0,100% 0,100% 100%,35% 100%,0 50%)}.cal .nxt{clip-path:polygon(0 0,65% 0,100% 50%,65% 100%,0 100%)}.cal .d{position:relative;aspect-ratio:1;font:inherit;padding:0;background:none;color:var(--ink);border:2px solid transparent;cursor:pointer}.cal .obs{border-bottom:4px solid #d62839}.cal .pub{background:#d62839;color:#fff;font-weight:400;clip-path:polygon(0 0,76% 0,100% 50%,76% 100%,0 100%)}.cal .mine::before{content:'';position:absolute;left:0;top:0;border-top:15px solid #1d6fe0;border-right:15px solid transparent}.cal .sel{border-color:var(--ink)}.cal .now{font-weight:400;font-size:1.25rem}.cal .now svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.cal .key span{display:inline-block;margin-right:12px}.cal .key i{display:inline-block;width:12px;height:12px;margin-right:4px}.cal .ev{display:block;width:100%;text-align:left;font:inherit;background:none;color:var(--ink);border:0;border-left:5px solid #d62839;padding:4px 8px;margin-top:6px;cursor:pointer}.cal .ev.o{border-left-style:dotted}.cal .ev.m{border-color:#1d6fe0}</style>`);
const ARROW='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M3 37L10 30M31 9L37 3M37 3h-9M37 3v9M3 37v-7M3 37h7" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/></svg>';
const CODES='AD AE AF AG AI AL AM AO AR AS AT AU AW AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CK CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NZ OM PA PE PF PG PH PK PL PM PR PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' ');
let region;try{region=new Intl.DisplayNames(['en'],{type:'region'})}catch(e){}
const country=c=>region?.of(c)||c;
const pad=n=>String(n).padStart(2,'0'),key=(y,m,d)=>y+'-'+pad(m+1)+'-'+pad(d),todayKey=()=>{const n=new Date();return key(n.getFullYear(),n.getMonth(),n.getDate())};
const at=(y,m,d)=>{const x=new Date(2000,0,1);x.setFullYear(y,m,d);return x};
const pretty=k=>{const [y,m,d]=k.split('-').map(Number);return at(y,m-1,d).toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})};
let marks=get('marks')||{},wanted=get('holCountry')||'',hol=null,note='',y,m,sel,ask=0;

const top=el('div','top','',win),title=el('b','','',top),back=el('button','chip','Today',top),shut=el('button','chip','Close',top);
const now=el('p','note','',win);
const nav=el('div','nav','',win),prev=el('button','arw','‹',nav),pick=el('div','pick','',nav),next=el('button','arw nxt','›',nav);
const month=el('select','','',pick),year=el('input','yr','',pick);
for(let i=0;i<12;i++)el('option','',new Date(2000,i,1).toLocaleDateString(undefined,{month:'long'}),month).value=i;
year.type='number';year.min=1900;year.max=2100;year.setAttribute('aria-label','Year');month.setAttribute('aria-label','Month');
prev.setAttribute('aria-label','Previous month');next.setAttribute('aria-label','Next month');
const grid=el('div','grid','',win),info=el('div','box note','',win),events=el('div','note','',win),legend=el('p','note key','',win);
legend.innerHTML='<span><i style="background:#d62839"></i>Holiday</span><span><i style="border-bottom:4px solid #d62839"></i>Observance</span><span><i style="background:#1d6fe0"></i>Your mark</span>';
const where=el('p','note','Holidays for:',win),sel2=el('select','','',where);
el('option','','Where I am (automatic)',sel2).value='';
CODES.map(c=>[c,country(c)]).sort((a,b)=>a[1].localeCompare(b[1])).forEach(([c,n])=>el('option','',n,sel2).value=c);
sel2.value=wanted;
const state=el('p','note','',win);

// your marks for one day, including ones that repeat every year
const mine=k=>Object.entries(marks).filter(([d,v])=>d===k||(v.yearly&&d.slice(5)===k.slice(5)&&d<k));
const saveMarks=()=>set('marks',marks);

function parse(text){
  const days={};
  text.replace(/\r?\n[ \t]/g,'').split('BEGIN:VEVENT').slice(1).forEach(v=>{
    const d=v.match(/^DTSTART[^:\n]*:(\d{4})(\d\d)(\d\d)/m),s=v.match(/^SUMMARY:(.*?)\r?$/m);
    if(!d||!s)return;
    const k=d[1]+'-'+d[2]+'-'+d[3];
    (days[k]||=[]).push([s[1].replace(/\\n/g,' ').replace(/\\(.)/g,'$1'),!/^DESCRIPTION:Observance/m.test(v)]);
  });
  return days;
}
async function holidays(){
  const n=++ask,old=get('hol');
  if(old&&old.wanted===wanted){hol=old;draw();if(Date.now()-old.at<864e5)return}else{hol=null}
  note='Loading holidays…';draw();
  try{const r=await fetch('/api/holidays?cc='+wanted);if(!r.ok)throw 0;
    const cc=r.headers.get('x-country'),days=parse(await r.text());if(n!==ask)return;
    if(!cc||!Object.keys(days).length)throw 0;
    hol={wanted,cc,at:Date.now(),days};set('hol',hol);note='';
  }catch(e){if(n!==ask)return;note=hol?'':'Couldn’t load holidays. Your marks still work.'}
  draw();
}

function draw(){
  title.textContent=at(y,m,1).toLocaleDateString(undefined,{month:'long',year:'numeric'});
  now.textContent='Today is '+pretty(todayKey());
  month.value=m;year.value=y;
  grid.textContent='';events.textContent='';
  for(let i=0;i<7;i++)el('small','',new Date(2023,0,1+i).toLocaleDateString(undefined,{weekday:'short'}),grid);
  for(let i=at(y,m,1).getDay();i>0;i--)el('span','','',grid);
  const length=at(y,m+1,0).getDate();
  for(let d=1;d<=length;d++){
    const k=key(y,m,d),h=hol?.days[k]||[],own=mine(k);
    const b=el('button','d',String(d),grid);
    if(h.some(e=>e[1]))b.classList.add('pub');else if(h.length)b.classList.add('obs');
    if(own.length)b.classList.add('mine');
    if(k===todayKey()){b.classList.add('now');b.insertAdjacentHTML('beforeend',ARROW)}
    if(k===sel)b.classList.add('sel');
    b.setAttribute('aria-label',[pretty(k),...h.map(e=>e[0]),...own.map(e=>e[1].name)].join(', '));
    b.onclick=()=>{sel=k;draw();details()};
    const row=(text,cls)=>{const e=el('button','ev '+cls,d+' · '+text,events);e.onclick=b.onclick};
    h.forEach(e=>row(e[0],e[1]?'':'o'));own.forEach(e=>row(e[1].name,'m'));
  }
  if(!events.firstChild)el('p','','Nothing marked this month',events);
  const noYear=hol&&!Object.keys(hol.days).some(k=>k.startsWith(y+'-'));
  state.textContent=note||(noYear?'No holiday data for '+y+'. Only recent and upcoming years are covered.':hol?'Holidays for '+country(hol.cc)+', from Google’s holiday calendar. Check official dates before making plans.':'');
}

// the chosen day: what is on it, and your own mark
function details(){
  info.textContent='';
  el('b','',pretty(sel),info);
  (hol?.days[sel]||[]).forEach(([name,pub])=>el('p','',(pub?'Holiday: ':'Observance: ')+name,info));
  mine(sel).forEach(([d,v])=>{const r=el('p','',v.name+(v.yearly?' (every year) ':' '),info);el('button','chip','Remove',r).onclick=()=>{delete marks[d];saveMarks();draw();details()}});
  const input=el('input','txt','',info);input.placeholder='Name this special day';input.maxLength=60;input.setAttribute('aria-label','Name this special day');
  const every=el('label','','',info);every.style.cssText='display:block;margin:6px 0';
  const tickbox=el('input','','',every);tickbox.type='checkbox';every.append(' Repeat every year');
  const add=el('button','chip','Mark this day',info);
  add.onclick=()=>{const name=input.value.trim();if(!name)return input.focus();marks[sel]={name,yearly:tickbox.checked};saveMarks();draw();details()};
  input.onkeydown=e=>{if(e.key==='Enter')add.click()};
}

function move(year_,month_){
  const d=at(year_,month_,1);
  if(d.getFullYear()<1900||d.getFullYear()>2100)return draw();
  y=d.getFullYear();m=d.getMonth();sel=null;info.textContent='Tap a day to see it or mark it';draw();
}
function goToday(){const n=new Date();move(n.getFullYear(),n.getMonth());sel=todayKey();draw();details()}
prev.onclick=()=>move(y,m-1);next.onclick=()=>move(y,m+1);
month.onchange=()=>move(y,+month.value);year.onchange=()=>move(+year.value||y,m);
back.onclick=goToday;shut.onclick=()=>win.close();
sel2.onchange=()=>{wanted=sel2.value;set('holCountry',wanted);holidays().then(()=>{if(sel)details()})};
const label=()=>{open.textContent='Open calendar · Today is '+new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',year:'numeric'})};
label();setInterval(label,6e4);
open.onclick=()=>{goToday();win.showModal();holidays().then(()=>{if(sel)details()})};
})();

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
// World map (Leaflet + OpenStreetMap), loaded only when asked. It sits in a dialog so dragging doesn't switch tabs
el('h2','','World map',page);
const openMap=el('button','chip w','Open world map',page),box=el('dialog','','',document.body);
box.style.cssText='width:96vw;max-width:900px;padding:8px';
el('button','chip','Close',box).onclick=()=>box.close();
const seek=el('input','q w','',box);seek.placeholder='Address, city or lat, lon — press Enter';
const hits=el('div','','',box),holder=el('div','','',box);holder.style.cssText='height:55vh;margin-top:8px';
const coords=el('p','note','Tap the map to get coordinates',box),copy=el('button','chip','Copy coordinates',box);
copy.hidden=true;
let map,pin,loading,picked='',searched=0;
const load=()=>loading||=new Promise((ok,no)=>{
  const css=el('link','','',document.head);css.rel='stylesheet';css.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
  const js=el('script','','',document.head);js.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
  js.onload=ok;js.onerror=()=>{js.remove();css.remove();loading=null;no()};
});
function mark(lat,lon){
  picked=lat.toFixed(6)+', '+lon.toFixed(6);coords.textContent=picked;copy.hidden=false;copy.textContent='Copy coordinates';
  if(pin)pin.setLatLng([lat,lon]);else pin=L.circleMarker([lat,lon],{radius:8,color:'#d00'}).addTo(map);
}
openMap.onclick=async()=>{
  box.showModal();
  try{await load()}catch(e){coords.textContent='Couldn’t load the map. Close and try again.';return}
  if(!map){
    map=L.map(holder,{worldCopyJump:true}).setView([20,0],1);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(map);
    map.on('click',e=>{const p=e.latlng.wrap();mark(p.lat,p.lng)});
    coords.textContent='Tap the map to get coordinates';
  }
  map.invalidateSize();
};
function go(lat,lon,zoom){if(!map)return;map.setView([lat,lon],zoom);mark(lat,lon)}
seek.onkeydown=async e=>{
  const v=seek.value.trim();if(e.key!=='Enter'||!v)return;
  const m=v.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if(m&&Math.abs(m[1])<=90&&Math.abs(m[2])<=180){hits.textContent='';return go(+m[1],+m[2],15)}
  // OpenStreetMap's Nominatim finds street addresses. Its rules: at most 1 search a second, only when the person asks
  if(Date.now()-searched<1100)return;searched=Date.now();
  hits.textContent='Searching…';
  try{const r=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=4&q='+encodeURIComponent(v));
    if(!r.ok)throw 0;const d=await r.json();
    hits.textContent=d.length?'':'No place found. Try just the street and city.';
    const show=p=>{if(!map)return;const [s,n,w,e]=p.boundingbox.map(Number);map.fitBounds([[s,w],[n,e]],{maxZoom:18});mark(+p.lat,+p.lon)};
    if(d.length===1)return show(d[0]);
    d.forEach(p=>{const b=el('button','chip w',p.display_name,hits);b.onclick=()=>{hits.textContent='';show(p)}});
  }catch(x){hits.textContent='Search failed. Try again.'}
};
copy.onclick=async()=>{try{await navigator.clipboard.writeText(picked);copy.textContent='Copied'}catch(e){copy.textContent='Couldn’t copy'}};

// Speed test (OpenSpeedTest widget), loaded only when asked
el('h2','','Internet speed test',page);
const run=el('button','chip w','Open speed test',page),speed=el('div','',null,page);
run.onclick=()=>{
  if(speed.firstChild){speed.textContent='';run.textContent='Open speed test';return}
  const f=el('iframe','','',speed);f.src='https://openspeedtest.com/speedtest';f.title='OpenSpeedTest';f.style.cssText='height:420px;margin-top:8px';
  const a=el('a','chip','Provided by OpenSpeedTest.com',speed);a.href='https://openspeedtest.com';a.target='_blank';a.rel='noopener';
  run.textContent='Close speed test';
};

// Apps and Browser
el('h2','','Apps and Browser',page);
const web=el('input','q','',page);web.type='search';web.placeholder='Search with Brave…';web.setAttribute('aria-label','Search with Brave');
const brave=el('a','chip w','Open Brave Search ↗',page);brave.style.display='block';brave.target='_blank';brave.rel='noopener';
const braveUrl=()=>{const v=web.value.trim();brave.href=v?'https://search.brave.com/search?q='+encodeURIComponent(v):'https://search.brave.com/'};
braveUrl();web.oninput=braveUrl;web.onkeydown=e=>{if(e.key==='Enter')brave.click()};
// Musify: the version comes from its official GitHub releases
const app=el('div','box note','',page);el('b','','Musify (free music app, Android)',app);
const ver=el('p','','Checking for updates…',app);
const apk=el('a','chip','Download APK',app);apk.href='https://github.com/gokadzev/Musify/releases/latest/download/Musify.apk';apk.target='_blank';apk.rel='noopener';apk.style.display='inline-block';
const info=el('a','chip','What’s new on GitHub ↗',app);info.href='https://github.com/gokadzev/Musify/releases/latest';info.target='_blank';info.rel='noopener';info.style.cssText='display:inline-block;margin-left:6px';
let latest=null;
function showVersion(){
  if(!latest){ver.textContent='Couldn’t check the version. Download still gets the latest.';return}
  const had=get('musify'),date=new Date(latest.at).toLocaleDateString();
  ver.textContent=(had&&had!==latest.tag?'🔴 New update: ':had?'✓ You tapped download for the latest: ':'Latest version: ')+latest.tag+' · '+date;
}
apk.addEventListener('click',()=>{if(latest){set('musify',latest.tag);showVersion()}});
async function musify(){
  const c=get('musifyLatest');
  if(c&&Date.now()-c.checked<36e5){latest=c;return showVersion()}
  try{const r=await fetch('https://api.github.com/repos/gokadzev/Musify/releases/latest');if(!r.ok)throw 0;const d=await r.json();
    latest={tag:d.tag_name,at:d.published_at,checked:Date.now()};set('musifyLatest',latest)}
  catch(e){latest=c}
  showVersion();
}
musify();

// Phone tools: QR, NFC, Bluetooth, flashlight. What works depends on the phone and browser
// Radio from Radio Browser, a free community list. The player sits outside the tabs, so it keeps playing until closed
(()=>{
el('h2','','Radio',page);
const card=el('div','box note','',page),country=el('select','','',card),name=el('input','q','',card),go=el('button','chip w','Search stations',card),drop=el('details','','',card),head=el('summary','chip w','Stations',drop),list=el('div','','',drop);
head.style.cssText='display:list-item;cursor:pointer;margin-top:8px';
list.style.cssText='max-height:45vh;overflow-y:auto;overscroll-behavior:contain;padding-right:4px';
let loaded=0;
drop.ontoggle=()=>{if(drop.open&&loaded&&Date.now()-loaded>18e5)search()}; // fetches a fresh list after 30 minutes
country.setAttribute('aria-label','Radio country');country.style.cssText='width:100%;font:inherit;padding:8px;margin-bottom:8px;background:var(--card);color:var(--ink)';
el('option','','All countries',country).value='';name.placeholder='Station name (optional)';name.setAttribute('aria-label','Station name');go.style.marginTop='8px';
const audio=el('audio','','',document.body),bar=el('div','box','',document.body),label=el('span','','',bar),toggle=el('button','chip','Pause',bar),stop=el('button','chip','Close',bar);
bar.hidden=true;bar.style.cssText='position:fixed;left:8px;right:8px;bottom:calc(68px + env(safe-area-inset-bottom,0px));z-index:20;gap:6px;align-items:center;padding:8px;background:var(--card)';
label.style.cssText='flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis';
const showBar=on=>{bar.hidden=!on;bar.style.display=on?'flex':'none'};showBar(false);
let station='',stream_='',tries=0,attempt=0;
const say=text=>{label.textContent=text};
function close(){station='';attempt++;audio.pause();audio.removeAttribute('src');audio.load();showBar(false)}
// opens the stream fresh. If that fails, tries once more with a new address so nothing old is reused
function connect(){
  const id=++attempt;audio.removeAttribute('src');audio.load();say('Loading '+station+'…');
  audio.src=tries?stream_+(stream_.includes('?')?'&':'?')+'_='+Date.now():stream_;
  audio.onerror=()=>failed(id);
  audio.play().catch(e=>{if(e.name!=='AbortError')failed(id)});
}
function failed(id){
  if(id!==attempt||!station)return;
  if(!tries++)return connect();
  attempt++;audio.pause();say('Couldn’t play '+station+'. Try another.');toggle.textContent='Play';
}
function play(s){
  station=s.name.trim();showBar(true);stream_=s.url_resolved;tries=0;connect();
  if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:station,artist:s.country||'Radio'});
  api('url/'+s.stationuuid).catch(()=>{}); // tells Radio Browser the station was played
}
audio.onplaying=()=>{say('▶ '+station);toggle.textContent='Pause'};
audio.onpause=()=>{if(station){say('Paused: '+station);toggle.textContent='Play'}};
// a live station starts again from "now" after a pause
toggle.onclick=()=>{if(audio.paused){tries=0;connect()}else audio.pause()};
stop.onclick=close;
// several copies of the list exist; if one is down the next is tried
async function api(path){
  for(const host of ['de1','de2','nl1','at1','fi1'])try{const r=await fetch('https://'+host+'.api.radio-browser.info/json/'+path,{signal:AbortSignal.timeout(8000)});if(r.ok)return await r.json()}catch(e){}
  throw 0;
}
let n=0;
async function search(){
  const mine=++n;list.textContent='Loading stations…';head.textContent='Stations · loading…';list.scrollTop=0;
  try{
    const found=await api('stations/search?hidebroken=true&is_https=true&order=clickcount&reverse=true&limit=400&countrycode='+country.value+'&name='+encodeURIComponent(name.value.trim()));
    if(mine!==n)return;list.textContent='';
    const seen=new Set(),good=found.filter(s=>!s.hls&&/^https:/.test(s.url_resolved)&&!seen.has(s.name.trim().toLowerCase())&&seen.add(s.name.trim().toLowerCase())).slice(0,250);loaded=Date.now();head.textContent='Stations ('+good.length+') · tap to open or close';
    if(!good.length)el('p','','No stations found',list);
    good.forEach(s=>{const b=el('button','chip w','▶ '+s.name.trim()+(country.value?'':' · '+(s.countrycode||'')),list);b.style.cssText='display:block;width:100%;margin-top:8px;text-align:left';b.onclick=()=>play(s)});
    el('small','','Stations from Radio Browser. Some may be offline.',list);
  }catch(e){if(mine===n){list.textContent='Couldn’t load stations. Tap Search to try again.';head.textContent='Stations'}}
}
const find=()=>{drop.open=true;search()};
go.onclick=find;country.onchange=find;name.onkeydown=e=>{if(e.key==='Enter')find()};
// loads only when you first open Tools, starting with your country
let started=false;
async function start(){
  if(started||!page.classList.contains('on'))return;started=true;
  const [geo,all]=await Promise.all([fetch('/api/geo').then(r=>r.json()).catch(()=>({})),api('countries?hidebroken=true').catch(()=>[])]);
  const names=new Intl.DisplayNames(['en'],{type:'region'});
  [...new Set(all.map(c=>c.iso_3166_1).filter(c=>/^[A-Z]{2}$/.test(c)))].map(c=>[c,names.of(c)]).sort((a,b)=>a[1].localeCompare(b[1])).forEach(([c,t])=>el('option','',t,country).value=c);
  if([...country.options].some(o=>o.value===geo.country))country.value=geo.country;
  search();
}
new MutationObserver(start).observe(page,{attributes:true,attributeFilter:['class']});start();
})();

// Currency converter. Rates from ExchangeRate-API, which updates once a day
(()=>{
el('h2','','Currency',page);
const card=el('div','box note','',page),amount=el('input','q','',card),row=el('div','','',card);
amount.type='number';amount.inputMode='decimal';amount.value=1;amount.setAttribute('aria-label','Amount');
row.style.cssText='display:grid;grid-template-columns:1fr auto 1fr;gap:6px;margin-top:8px';
const from=el('select','','',row),swap=el('button','chip','⇄',row),to=el('select','','',row),out=el('b','','Loading rates…',card),info=el('small','','',card);
from.setAttribute('aria-label','From currency');to.setAttribute('aria-label','To currency');swap.setAttribute('aria-label','Swap currencies');
for(const s of [from,to])s.style.cssText='min-width:0;width:100%;font:inherit;padding:8px;background:var(--card);color:var(--ink)';
out.style.cssText='display:block;margin:10px 0;font-size:1.3rem';info.style.display='block';
const HOME={PH:'PHP',US:'USD',GB:'GBP',CA:'CAD',AU:'AUD',NZ:'NZD',JP:'JPY',KR:'KRW',CN:'CNY',HK:'HKD',TW:'TWD',SG:'SGD',MY:'MYR',ID:'IDR',TH:'THB',VN:'VND',IN:'INR',PK:'PKR',BD:'BDT',AE:'AED',SA:'SAR',QA:'QAR',KW:'KWD',IL:'ILS',TR:'TRY',RU:'RUB',UA:'UAH',PL:'PLN',CZ:'CZK',HU:'HUF',RO:'RON',BG:'EUR',SE:'SEK',NO:'NOK',DK:'DKK',CH:'CHF',BR:'BRL',MX:'MXN',AR:'ARS',CL:'CLP',CO:'COP',PE:'PEN',ZA:'ZAR',EG:'EGP',NG:'NGN',KE:'KES',MA:'MAD'};
'AT BE HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES'.split(' ').forEach(c=>HOME[c]='EUR');
let data=get('fx'),home;
const names=new Intl.DisplayNames(['en'],{type:'currency'});
function calc(){
  if(!data)return;const v=amount.value===''?NaN:+amount.value;
  out.textContent=isFinite(v)?new Intl.NumberFormat(undefined,{style:'currency',currency:to.value}).format(v/data.rates[from.value]*data.rates[to.value]):'Type an amount';
}
function fill(){
  if(!data)return;
  const saved=get('fxPick'),first=data.rates[home]?home:'USD',a=saved?.[0]||first,b=saved?.[1]||(first==='USD'?'PHP':'USD');
  for(const s of [from,to]){s.textContent='';Object.keys(data.rates).forEach(c=>el('option','',c+' · '+names.of(c),s).value=c)}
  from.value=a;to.value=b;calc();
  info.textContent=(home?'Your location looks like '+home+'. ':'')+'Rates updated '+new Date(data.updated).toLocaleDateString()+'. Banks charge a bit more. ';
  const l=el('a','','Rates by Exchange Rate API',info);l.href='https://www.exchangerate-api.com';l.target='_blank';l.rel='noopener';
}
async function refresh(){
  if(!data||Date.now()-data.got>36e5)try{const d=await(await fetch('https://open.er-api.com/v6/latest/USD')).json();if(d.result!=='success')throw 0;
    data={rates:d.rates,updated:d.time_last_update_unix*1000,got:Date.now()};set('fx',data);fill()}catch(e){if(!data)out.textContent='Couldn’t load rates. Reload to try again.'}
}
const pick=()=>{set('fxPick',[from.value,to.value]);calc()};
from.onchange=to.onchange=pick;amount.oninput=calc;
swap.onclick=()=>{[from.value,to.value]=[to.value,from.value];pick()};
fill();refresh();setInterval(refresh,36e5);
fetch('/api/geo').then(r=>r.json()).then(d=>{home=HOME[d.country];fill()}).catch(()=>{});
})();

// Translator
(()=>{
el('h2','','Translate',page);
const card=el('div','box note','',page),row=el('div','','',card);row.style.cssText='display:grid;grid-template-columns:1fr auto 1fr;gap:6px';
const from=el('select','','',row),swap=el('button','chip','⇄',row),to=el('select','','',row);swap.setAttribute('aria-label','Swap languages');
from.setAttribute('aria-label','From');to.setAttribute('aria-label','To');
const names=new Intl.DisplayNames(['en'],{type:'language'});
const list='af am ar az be bg bn bs ca ceb cs cy da de el en es et eu fa fi fil fr ga gl gu ha haw he hi hr ht hu hy id ig is it ja jv ka kk km kn ko ku ky lo lt lv mg mi mk ml mn mr ms mt my ne nl no ny or pa pl ps pt ro ru rw sd si sk sl sm so sq sr su sv sw ta te tg th tk tr tt ug uk ur uz vi xh yi yo yue zh-Hans zh-Hant zu ilo pam war'.split(' ').map(c=>[c,names.of(c)]).sort((a,b)=>a[1].localeCompare(b[1]));
el('option','','Detect language',from).value='';
for(const s of [from,to]){list.forEach(([c,n])=>el('option','',n,s).value=c);s.style.cssText='min-width:0;width:100%;font:inherit;padding:8px;background:var(--card);color:var(--ink)'}
from.value=get('trFrom')??'en';to.value=get('trTo')||'fil';
const area=hint=>{const a=el('textarea','','',card);a.rows=4;a.placeholder=hint;a.setAttribute('aria-label',hint);a.style.cssText='display:block;box-sizing:border-box;resize:none;width:100%;margin-top:8px;font:inherit;padding:8px;background:var(--card);color:var(--ink)';a.ontouchstart=e=>e.stopPropagation();return a};
const input=area('Type here'),go=el('button','chip w','Translate',card),output=area('Translation');input.maxLength=1500;output.readOnly=true;
const copy=el('button','chip','Copy',card);copy.style.margin='12px 8px 0 0';
const state=el('small','',' Made by AI, so check anything important.',card);
let n=0;
const save=()=>{set('trFrom',from.value);set('trTo',to.value);swap.disabled=!from.value;swap.style.opacity=from.value?1:.4};save();
async function run(){
  const text=input.value.trim(),mine=++n;if(!text){output.value='';return}
  output.value='Translating…';
  try{const r=await fetch('/api/translate',{method:'POST',body:JSON.stringify({text,from:from.value,to:to.value})});if(!r.ok)throw 0;const d=await r.json();if(mine===n)output.value=d.text}
  catch(e){if(mine===n)output.value='Couldn’t translate. Try again, or tomorrow if today’s free limit is used up.'}
}
go.onclick=run;
from.onchange=to.onchange=()=>{save();if(input.value.trim())run()};
swap.onclick=()=>{[from.value,to.value]=[to.value,from.value];if(output.value&&!/^(Translating|Couldn’t)/.test(output.value))input.value=output.value;save();run()};
copy.onclick=()=>navigator.clipboard?.writeText(output.value);
})();

el('h2','','Phone tools',page);
const tool=name=>{const d=el('details','box note','',page);el('summary','',name,d).style.cursor='pointer';return d};
const button=(text,to,fn)=>{const b=el('button','chip w',text,to);b.onclick=fn;return b};
let stream=null,scanning=0,torch=null,blink=null,camAsk=0;
function stopCamera(){
  camAsk++;scanning++;clearInterval(blink);blink=torch=null;
  stream?.getTracks().forEach(t=>t.stop());stream=null;video.hidden=true;scanStop.hidden=true;light.textContent='Turn flashlight on';sos.textContent='SOS blink';
}
async function camera(){
  stopCamera();const n=camAsk;
  const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
  if(n!==camAsk){s.getTracks().forEach(t=>t.stop());throw 0}
  return stream=s;
}

// Photo tools: the picture stays on the phone, nothing is uploaded
function pickPhoto(to,label,capture,fn){
  const input=el('input','','',to);input.type='file';input.accept='image/*';input.hidden=true;if(capture)input.capture='environment';
  input.onchange=()=>{const f=input.files[0];input.value='';if(f)fn(f)};button(label,to,()=>input.click());
}
async function drawPhoto(file,max){
  const url=URL.createObjectURL(file),img=new Image();img.src=url;
  try{await img.decode()}finally{URL.revokeObjectURL(url)}
  const k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');
  c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c;
}
function savePhoto(c,name,to,cancel){
  c.toBlob(b=>{const view=el('img','','',to);view.src=URL.createObjectURL(b);view.alt='Your photo';view.style.cssText='width:100%;margin-top:8px';
    const a=el('a','chip','⬇ Save photo',to);a.href=view.src;a.download=name;a.style.cssText='display:inline-block;margin-top:8px';
    const x=el('button','chip','✕ Cancel',to);x.style.margin='8px 0 0 8px';x.onclick=()=>{URL.revokeObjectURL(view.src);cancel()}},'image/jpeg',.92);
}
// Reads phone, date and location from a JPEG's hidden data
async function hiddenInfo(file){
  const v=new DataView(await file.slice(0,262144).arrayBuffer());
  if(v.byteLength<4||v.getUint16(0)!==0xFFD8)return null;
  const out={};
  try{
    for(let p=2;p+10<v.byteLength;p+=2+v.getUint16(p+2)){
      if(v.getUint16(p)!==0xFFE1||v.getUint32(p+4)!==0x45786966)continue;
      const t=p+10,le=v.getUint16(t)===0x4949,u16=o=>v.getUint16(t+o,le),u32=o=>v.getUint32(t+o,le);
      const dir=o=>{const m={};for(let i=0,n=u16(o);i<n;i++){const e=o+2+i*12;m[u16(e)]=e}return m};
      const text=e=>{if(!e)return'';const n=u32(e+4),o=n>4?u32(e+8):e+8;let s='';for(let i=0;i<n-1;i++)s+=String.fromCharCode(v.getUint8(t+o+i));return s.trim()};
      const main=dir(u32(4));
      out.Phone=(text(main[0x10F])+' '+text(main[0x110])).trim();
      out.Taken=text((main[0x8769]?dir(u32(main[0x8769]+8))[0x9003]:0)||main[0x132]);
      if(main[0x8825]){const g=dir(u32(main[0x8825]+8));
        const deg=(e,ref,minus)=>{const o=u32(e+8);let d=0;for(let i=0;i<3;i++)d+=u32(o+i*8)/u32(o+i*8+4)/60**i;return (text(ref)===minus?-d:d).toFixed(5)};
        if(g[2]&&g[4]){const at=deg(g[2],g[1],'S')+', '+deg(g[4],g[3],'W');if(!at.includes('NaN'))out.Location=at}}
      break;
    }
  }catch(e){}
  return out;
}

const cleaner=tool('Photo info cleaner');
el('p','','See hidden details in a photo and remove them. The photo stays on your phone.',cleaner);
let cleanAsk=0;
pickPhoto(cleaner,'Choose a photo',false,async f=>{
  const n=++cleanAsk;cleanOut.textContent='Reading…';
  try{
    const info=await hiddenInfo(f),c=await drawPhoto(f,4096);if(n!==cleanAsk)return;cleanOut.textContent='';
    const found=Object.entries(info||{}).filter(x=>x[1]);
    if(!info)el('p','note','I can only list details from JPG photos. The clean copy still has them removed.',cleanOut);
    else if(!found.length)el('p','note','No phone, date or location found.',cleanOut);
    else for(const [k,val] of found)el('p','note',k+': '+val,cleanOut);
    el('p','note','Clean copy without hidden details:',cleanOut);savePhoto(c,'clean-photo.jpg',cleanOut,()=>{cleanAsk++;cleanOut.textContent=''});
  }catch(e){cleanOut.textContent='Couldn’t open this photo.'}
});
const cleanOut=el('div','','',cleaner);

const retro=tool('📷 Retro camera');
el('p','','Take or choose a photo, then pick an old-style look.',retro);
let retroFile=null,retroAsk=0;
const usePhoto=f=>{retroFile=f;develop()};
pickPhoto(retro,'Take a photo',true,usePhoto);pickPhoto(retro,'Choose from gallery',false,usePhoto);
const look=el('select','chip w','',retro);look.setAttribute('aria-label','Photo style');
for(const name of ['90s film','Old digicam','Black and white','Sepia','Game Boy'])el('option','',name,look);
look.onchange=()=>develop();
const retroOut=el('div','','',retro);
async function develop(){
  if(!retroFile)return;const n=++retroAsk,style=look.value;retroOut.textContent='Developing…';
  try{
    const c=await drawPhoto(retroFile,style==='Game Boy'?240:style==='Old digicam'?640:1600);if(n!==retroAsk)return;
    const x=c.getContext('2d'),data=x.getImageData(0,0,c.width,c.height),d=data.data,w=c.width,h=c.height;
    const green=[[15,56,15],[48,98,48],[139,172,15],[155,188,15]];
    for(let i=0;i<d.length;i+=4){
      let r=d[i],g=d[i+1],b=d[i+2];const l=.3*r+.59*g+.11*b;
      if(style==='Black and white')r=g=b=(l-128)*1.2+128;
      else if(style==='Sepia'){r=l*1.07+25;g=l*.9+12;b=l*.7}
      else if(style==='Game Boy')[r,g,b]=green[Math.min(3,l>>6)];
      else if(style==='Old digicam'){r=l+(r-l)*1.4+8;g=l+(g-l)*1.4+5;b=l+(b-l)*1.3+12}
      else{const grain=(Math.random()-.5)*30,dx=(i/4%w)/w-.5,dy=(i/4/w|0)/h-.5,edge=1-(dx*dx+dy*dy)*.9;
        r=(r*.9+35+grain)*edge;g=(g*.88+22+grain)*edge;b=(b*.75+25+grain)*edge}
      d[i]=r;d[i+1]=g;d[i+2]=b;
    }
    x.putImageData(data,0,0);
    if(style==='90s film'||style==='Old digicam'){const t=new Date(),s=Math.round(w/28);x.font='bold '+s+'px monospace';x.textAlign='right';x.fillStyle='#ff9d2e';x.fillText("'"+String(t.getFullYear()).slice(2)+' '+(t.getMonth()+1)+' '+t.getDate(),w-s,h-s)}
    retroOut.textContent='';savePhoto(c,'retro-photo.jpg',retroOut,()=>{retroAsk++;retroFile=null;retroOut.textContent=''});
  }catch(e){retroOut.textContent='Couldn’t open this photo.'}
}

const short=tool('🔗 Short link revealer');
el('p','','See where a short link goes before you open it.',short);
const shortInput=el('input','chip w','',short);shortInput.type='url';shortInput.placeholder='Paste a short link';shortInput.setAttribute('aria-label','Short link');
button('Show where it goes',short,async()=>{
  const link=shortInput.value.trim();if(!link)return;shortOut.textContent='Checking…';
  try{
    const r=await fetch('/api/unshort?url='+encodeURIComponent(link)),j=await r.json();shortOut.textContent='';
    if(j.error){el('p','note',j.error,shortOut);return}
    j.steps.forEach((u,i)=>el('p','note',(i===j.steps.length-1?'Ends at: ':(i+1)+'. ')+u,shortOut).style.wordBreak='break-all');
    el('p','note','This does not mean the link is safe. Some pages redirect again after you open them.',shortOut);
    outLink('Check it on VirusTotal ↗','https://www.virustotal.com/gui/home/url',shortOut);
  }catch(e){shortOut.textContent='Couldn’t check this link.'}
});
const shortOut=el('div','','',short);

const leak=tool('🔑 Password leak check');
el('p','','See if a password is in a known data leak. Your password never leaves your phone.',leak);
const pass=el('input','chip w','',leak);pass.type='password';pass.autocomplete='off';pass.placeholder='Type a password';pass.setAttribute('aria-label','Password to check');
let leakAsk=0;pass.oninput=()=>{leakAsk++;leakOut.textContent=''};
button('Check password',leak,async()=>{
  const n=++leakAsk;if(!pass.value)return;leakOut.textContent='Checking…';
  try{
    const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-1',new TextEncoder().encode(pass.value)))].map(b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
    // only the first 5 letters of the code are sent; the matching is done here
    const r=await fetch('https://api.pwnedpasswords.com/range/'+hash.slice(0,5));if(!r.ok)throw 0;
    const hit=(await r.text()).split('\n').find(x=>x.startsWith(hash.slice(5)+':')),times=hit?Number(hit.split(':')[1]):0;
    if(n!==leakAsk)return;
    leakOut.textContent='';
    el('p','note',times?'⚠️ Found '+times.toLocaleString()+' times in leaks. Do not use this password. Change it everywhere you used it.':'✅ Not found in the known leaks. That does not prove it is strong or safe.',leakOut);
  }catch(e){if(n===leakAsk)leakOut.textContent='Couldn’t check now. Try again later.'}
});
const leakOut=el('div','','',leak);

const age=tool('🗓️ Website age check');
el('p','','See when a website’s address was registered. A very new one can be a warning sign.',age);
const site=el('input','chip w','',age);site.type='url';site.placeholder='example.com';site.setAttribute('aria-label','Website');
let ageAsk=0;
button('Check website',age,async()=>{
  const n=++ageAsk;let host='';
  try{const t=site.value.trim();host=new URL(t.includes('://')?t:'https://'+t).hostname.replace(/\.$/,'')}catch(e){}
  if(!/\.[a-z][a-z0-9-]+$/i.test(host)){ageOut.textContent='Type a website, like example.com';return}
  ageOut.textContent='Checking…';
  try{
    let parts=host.split('.'),data=null,name='';
    // drop front parts like "www" until the registry knows the name
    while(parts.length>1&&!data){name=parts.join('.');const r=await fetch('https://rdap.org/domain/'+name);if(r.ok)data=await r.json();else if(r.status!==404&&r.status!==400)throw 0;parts.shift()}
    if(n!==ageAsk)return;
    const made=data?.events?.find(e=>e.eventAction==='registration')?.eventDate;
    ageOut.textContent='';
    if(!made){el('p','note','No registration date found. Some website endings do not share it, so this does not mean the site is fake.',ageOut);return}
    const days=Math.floor((Date.now()-new Date(made))/864e5),years=Math.floor(days/365.25);
    el('p','note',name+' was registered on '+new Date(made).toLocaleDateString('en',{dateStyle:'long',timeZone:'UTC'})+' ('+(years?years+(years>1?' years':' year'):days+' days')+' ago).',ageOut);
    el('p','note',days<180?'⚠️ Very new. Be careful with passwords and money.':'An old address can still be unsafe.',ageOut);
  }catch(e){if(n===ageAsk)ageOut.textContent='Couldn’t check this website now.'}
});
const ageOut=el('div','','',age);

// QR
const qr=tool('QR codes: scan or make');
const video=el('video','','',qr);video.playsInline=true;video.muted=true;video.hidden=true;video.style.cssText='width:100%;margin-top:8px';
const scanResult=el('div','','');
function showCode(text){
  scanResult.textContent='';el('p','note',text,scanResult).style.wordBreak='break-all';
  if(/^https?:\/\//i.test(text)){const a=el('a','chip','Open this link ↗',scanResult);a.href=text;a.target='_blank';a.rel='noopener';el('small','',' Check the address first.',scanResult)}
}
button('Scan with camera',qr,async()=>{
  if(!window.BarcodeDetector){scanResult.textContent='This browser can’t scan. Try Chrome on Android.';return}
  try{
    const read=new BarcodeDetector({formats:['qr_code']});video.srcObject=await camera();const n=scanning;video.hidden=false;scanStop.hidden=false;scanResult.textContent='Point at a QR code…';await video.play();
    while(n===scanning){const found=await read.detect(video).catch(()=>[]);if(n!==scanning)return;if(found.length){showCode(found[0].rawValue);stopCamera();return}await new Promise(r=>setTimeout(r,250))}
  }catch(e){stopCamera();scanResult.textContent='Couldn’t open the camera. Check the camera permission.'}
});
const scanStop=button('Stop camera',qr,()=>{stopCamera();scanResult.textContent=''});scanStop.hidden=true;
qr.append(scanResult);
const qrText=el('input','q','',qr);qrText.placeholder='Text or link to turn into a QR';qrText.style.marginTop='8px';
const qrOut=el('div','','');
button('Make QR',qr,()=>{
  const v=qrText.value.trim();if(!v)return qrText.focus();
  const make=()=>{qrOut.textContent='';const d=el('div','','',qrOut);d.style.cssText='background:#fff;padding:14px;display:table;margin:8px auto';
    try{new QRCode(d,{text:v,width:220,height:220,correctLevel:QRCode.CorrectLevel.M})}catch(e){qrOut.textContent='Too long for a QR code.'}};
  if(window.QRCode)return make();
  const js=el('script','','',document.head);js.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';js.onload=make;js.onerror=()=>{js.remove();qrOut.textContent='Couldn’t load the QR maker. Try again.'};
});
qr.append(qrOut);

// NFC
const nfc=tool('NFC tags: read or write');
const nfcText=el('input','q','',nfc);nfcText.placeholder='Text or link to write';nfcText.style.marginTop='8px';
const nfcOut=el('p','','');let nfcStop=null;
async function useNfc(write){
  if(!window.NDEFReader){nfcOut.textContent='NFC isn’t available in this browser. It needs Chrome on an Android phone with NFC.';return}
  const v=nfcText.value.trim();if(write&&!v)return nfcText.focus();
  nfcStop?.abort();const stop=nfcStop=new AbortController();
  try{
    const tag=new NDEFReader();nfcOut.textContent='Hold the tag to the back of your phone…';
    if(write){await tag.write({records:[/^https?:\/\//i.test(v)?{recordType:'url',data:v}:{recordType:'text',data:v}]},{signal:stop.signal});nfcOut.textContent='Written ✓';return}
    tag.onreading=e=>{const lines=[...e.message.records].map(r=>{try{return new TextDecoder(r.encoding||'utf-8').decode(r.data)}catch(x){return '('+r.recordType+' data)'}});nfcOut.textContent=lines.join(' · ')||'The tag is empty';stop.abort()};
    tag.onreadingerror=()=>{nfcOut.textContent='Couldn’t read this tag.'};
    await tag.scan({signal:stop.signal});
  }catch(e){if(e.name!=='AbortError')nfcOut.textContent='NFC didn’t work. Check that NFC is on and permission is allowed.'}
}
button('Read a tag',nfc,()=>useNfc(false));
button('Write to a tag (replaces what’s on it)',nfc,()=>useNfc(true));
button('Cancel',nfc,()=>{nfcStop?.abort();nfcOut.textContent=''});
nfc.append(nfcOut);

// Bluetooth
const bt=tool('Bluetooth check');
const btOut=el('p','','');
button('Choose a device',bt,async()=>{
  if(!navigator.bluetooth){btOut.textContent='Bluetooth isn’t available in this browser.';return}
  let device;
  try{device=await navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:['battery_service']})}catch(e){btOut.textContent='No device chosen. Check that Bluetooth and location are on.';return}
  const name=device.name||'Unnamed device';btOut.textContent=name+' · connecting…';
  try{const g=await device.gatt.connect();
    let battery='battery not shared';
    try{const c=await (await g.getPrimaryService('battery_service')).getCharacteristic('battery_level');battery='battery '+(await c.readValue()).getUint8(0)+'%'}catch(e){}
    btOut.textContent=name+' · connected · '+battery;g.disconnect();
  }catch(e){btOut.textContent=name+' · found, but it wouldn’t connect'}
});
bt.append(btOut);

// Flashlight
const fl=tool('Flashlight');
const flOut=el('p','','');
async function getTorch(){
  const t=(await camera()).getVideoTracks()[0];
  await new Promise(r=>setTimeout(r,300));
  if(!t.getCapabilities?.().torch){stopCamera();throw 0}
  return torch=t;
}
const set_=on=>torch?.applyConstraints({advanced:[{torch:on}]}).catch(()=>{});
const noTorch=()=>{flOut.textContent='Couldn’t use the flashlight on this phone or browser.'};
const light=button('Turn flashlight on',fl,async()=>{
  if(light.textContent!=='Turn flashlight on')return stopCamera();
  try{await getTorch();await set_(true);light.textContent='Turn flashlight off';flOut.textContent=''}catch(e){noTorch()}
});
const sos=button('SOS blink',fl,async()=>{
  if(sos.textContent!=='SOS blink')return stopCamera();
  try{await getTorch();flOut.textContent='';sos.textContent='Stop SOS';
    // ... --- ... in 200 ms steps
    const code='101010001110111011100010101000000';let i=0;blink=setInterval(()=>set_(code[i++%code.length]==='1'),200);
  }catch(e){noTorch()}
});
fl.append(flOut);
// release the camera and NFC when leaving
const leave=()=>{stopCamera();nfcStop?.abort()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()});
new MutationObserver(()=>{if(!page.classList.contains('on'))leave()}).observe(page,{attributes:true,attributeFilter:['class']});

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
const dlg=el('div','box','',document.body),logo=document.querySelector('.logo');
// A docked panel, not a pop-up: it stays open while you use Links, Today, News, Tools, Near me or Country underneath it
dlg.style.cssText='display:none;position:fixed;left:8px;right:8px;top:calc(60px + env(safe-area-inset-top,0px));max-height:60vh;overflow-y:auto;overscroll-behavior:contain;z-index:18;padding:10px';
dlg.open=false;
const showPanel=()=>{dlg.style.display='block';dlg.open=true;badge.style.display='none'};
const hidePanel=()=>{dlg.style.display='none';dlg.open=false;if(key)badge.style.display='block'};
let key='';try{key=localStorage.getItem('adminKey')||''}catch(e){}
let livePoll=null,adminAsk=0;
const badge=el('button','chip','','');badge.style.cssText='position:fixed;left:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:19;display:none';
badge.onclick=()=>{admin();showPanel()};
function logout(){key='';try{localStorage.removeItem('adminKey')}catch(e){}clearInterval(livePoll);livePoll=null;badge.remove();hidePanel()}
async function admin(action='list',target){
  const mine=++adminAsk; // if another admin() starts before this one finishes, this older one must not render at all
  dlg.textContent='';el('button','chip','Close',dlg).onclick=hidePanel;
  if(key)el('button','chip','Log out',dlg).onclick=logout;
  const input=el('input','q w','',dlg);input.type='password';input.placeholder='Admin key, then press Enter';
  input.onkeydown=e=>{if(e.key==='Enter'){key=input.value;try{localStorage.setItem('adminKey',key)}catch(e){}admin()}};
  if(!key)return;
  input.hidden=true;const msg=el('p','','Loading…',dlg);
  try{
    const r=await fetch('/api/admin',{method:'POST',headers:{'x-key':key},body:JSON.stringify({action,target})});
    const d=await r.json().catch(()=>({}));
    if(mine!==adminAsk)return; // a newer admin() already took over; drop this stale result
    if(!r.ok)throw{status:r.status,text:d.error||'Couldn’t load the admin panel.'};
    msg.textContent=`Online: ${d.online.length} · Visits: ${d.visits.length} · Banned: ${d.bans.length}`;
    badge.textContent='🟢 '+d.online.length+' online';if(!badge.isConnected)document.body.append(badge);badge.style.display=dlg.open?'none':'block';
    const button=(id,to)=>{if(id===d.you)return el('small','',' (you)',to);const on=d.bans.includes(id);el('button','chip',on?'Unban':'Ban',to).onclick=()=>admin(on?'unban':'ban',id)};
    // two sections you can open or close on their own
    const live=el('details','','',dlg);live.open=true;el('summary','',`🟢 Online right now (${d.online.length})`,live);
    if(!d.online.length)el('p','note','Nobody else right now',live);
    d.online.sort((a,b)=>b.time-a.time).forEach(v=>{const c=el('div','box note',`${v.place||'Unknown'} · ${v.device} · ID ${v.id}`,live);button(v.id,c)});
    const list=el('details','','',dlg);el('summary','',`📋 Visits & bans (${d.visits.length} visits, ${d.bans.length} banned)`,list);
    d.bans.forEach(id=>button(id,el('p','note','Banned: '+id,list)));
    d.visits.forEach(v=>{const c=el('div','box note',`${new Date(v.time).toLocaleString()} · ${v.device} · ${v.place} · From: ${v.from} · ID ${v.id} `,list);button(v.id,c)});
  }catch(e){if(mine!==adminAsk)return;key='';try{localStorage.removeItem('adminKey')}catch(e){}input.hidden=false;msg.textContent=e?.text||'Couldn’t load the admin panel.';clearInterval(livePoll);livePoll=null;return}
  clearInterval(livePoll);livePoll=setInterval(()=>{if(key)admin()},15000); // keeps the floating badge and panel current, on every section, until logout
}
let taps=[];
logo.onclick=()=>{const n=Date.now();taps=[...taps.filter(t=>n-t<3000),n];if(taps.length<5)return;taps=[];admin();showPanel()};

// Broken link check: asks this site to visit each link, a few at a time
(()=>{
el('h2','','🔗 Broken link check',page);
const card=el('div','box note','',page),go=el('button','chip w','Check all my links',card),state=el('p','','Shows which links stopped working.',card),out=el('div','','',card);
go.onclick=async()=>{
  const links=Object.values(GROUPS).flat().map(x=>[x[0],x[1]]).filter(x=>/^https?:/.test(x[1])),found={broken:[],unsure:[],ok:[]};
  go.disabled=true;out.textContent='';let next=0,done=0;
  const one=async()=>{while(next<links.length){const [name,url]=links[next++];let s='unsure',code='';
    // a link that isn't clearly working gets a second try
    for(let t=0;t<2&&s!=='ok'&&s!=='broken';t++)try{const r=await fetch('/api/check?url='+encodeURIComponent(url));if(r.ok){const j=await r.json();s=j.state;code=j.code||''}}catch(e){}
    (found[s]||found.unsure).push([name,url,code]);state.textContent='Checking '+(++done)+' of '+links.length+'…'}};
  await Promise.all([one(),one(),one(),one()]);
  state.textContent=`❌ ${found.broken.length} broken · ⚠️ ${found.unsure.length} couldn’t tell · ✅ ${found.ok.length} working`;
  for(const [key,title] of [['broken','❌ Broken'],['unsure','⚠️ Couldn’t tell (often still works, tap to try)'],['ok','✅ Working']]){
    if(!found[key].length)continue;const d=el('details','','',out);d.open=key==='broken';el('summary','',title+' ('+found[key].length+')',d);
    found[key].forEach(([name,url,code])=>{const a=el('a','chip w',name+(key!=='ok'&&code?' (error '+code+')':'')+' ↗',d);a.href=url;a.target='_blank';a.rel='noopener';a.style.cssText='display:block;margin-top:6px'})}
  el('p','note','Checked '+new Date().toLocaleString()+'. New links on the Links tab are checked too.',out);
  if(found.broken.length){const copy=el('button','chip w','Copy broken links',out);copy.onclick=()=>navigator.clipboard.writeText(found.broken.map(x=>x[0]+' '+x[1]).join('\n')).then(()=>copy.textContent='Copied',()=>copy.textContent='Couldn’t copy')}
  go.disabled=false;
};
})();

// Favourites on Links: tap a star to keep that card at the top. Saved on this phone only
setTimeout(()=>{
  const list=document.getElementById('list'),all=Object.values(GROUPS).flat(),cards=[...list.querySelectorAll('.item > .go')];
  const top=el('div','group',''),nav=list.querySelector('nav.jump');el('h2','','Favourites',top);nav.after(top);
  const chip=el('button','chip','★ Favourites','');chip.type='button';chip.onclick=()=>top.scrollIntoView({block:'start'});nav.prepend(chip);
  let favs=get('favs')||[];
  // follows the card's height, so the star stays put when a preview opens under it
  const middle=(go,b)=>new ResizeObserver(()=>{if(go.offsetHeight)b.style.top=go.offsetTop+go.offsetHeight/2+'px'}).observe(go);
  const stars=cards.map((go,i)=>{
    const item=go.parentNode,url=all[i][1],b=el('button','','',item);b.type='button';item.style.position='relative';
    b.style.cssText='position:absolute;right:6px;transform:translateY(-50%);z-index:2;background:none;border:0;color:var(--ink);font-size:1.15rem;line-height:1;padding:6px 3px;cursor:pointer';
    middle(go,b);
    b.onclick=()=>{favs=favs.includes(url)?favs.filter(u=>u!==url):[...favs,url];set('favs',favs);paint()};
    return {b,go,url,name:all[i][0],search:item.dataset.s};
  });
  function paint(){
    top.querySelectorAll('.item').forEach(e=>e.remove());
    stars.forEach(s=>{const on=favs.includes(s.url);s.b.textContent=on?'★':'☆';s.b.setAttribute('aria-label',(on?'Remove from favourites: ':'Add to favourites: ')+s.name)});
    favs.forEach(url=>{const s=stars.find(x=>x.url===url);if(!s)return;
      const item=el('section','item','',top);item.dataset.s=s.search;item.style.position='relative';
      const go=s.go.cloneNode(true);go.removeAttribute('aria-expanded');go.onclick=()=>window.open(url,'_blank','noopener');item.append(go);
      const off=s.b.cloneNode(true);off.onclick=s.b.onclick;item.append(off);middle(go,off)});
    const none=!top.querySelector('.item');top.hidden=chip.hidden=none;
  }
  paint();
});
})();
