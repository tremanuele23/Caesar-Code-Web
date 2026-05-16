var alph = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        
            var frase;
            var result;
            var step
            var lung = alph.length;

            function cripta() {
                step = parseInt(document.getElementById("step").value);
                result="";
                var car;
                var wasMasc;
                var input = document.getElementById("IN");
                frase = input.value;
                var found;
                for (var i = 0; i<frase.length; i++) {
                    found = false;
                    wasMasc = false;
                    for(var j = 0; j<lung; j++) {
                        if (frase[i].toUpperCase()==alph[j]) {
                            if (frase[i]==alph[j]) {wasMasc = true;}
                            
                            found=true;
                            if (j<lung-step) {
                                car = alph[j+step];
                            }
                            else {
                                car = alph[j-lung+step];
                            }
                            if(wasMasc) {result+=car;}
                            else {result += car.toLowerCase();}
                        }
                    }
                    if(!found)
                        result+=frase[i];
                }


                document.getElementById("output").innerText=result;
                input.value="";
            }
        
            function decifra() {
                step = parseInt(document.getElementById("step").value);
                result="";
                var car;
                var wasMasc
                var input = document.getElementById("IN");
                frase = input.value;
                var found;
                for (var i = 0; i<frase.length;i++) {
                    found = false;
                    wasMasc=false;
                    for(var j = 0; j<lung; j++) {
                        if (frase[i].toUpperCase()==alph[j]) {
                            if(frase[i]==alph[j]) {wasMasc=true;}
                            found=true;
                            if (j>=step)
                                car = alph[j-step];
                            else {
                                car = alph[lung+j-step];
                            }
                            if(wasMasc) {result+=car;}
                            else {result += car.toLowerCase();}
                        }
                    }
                    if(!found)
                        result+=frase[i];
                }
                document.getElementById("output").innerText= result;
                input.value="";
            }
        


        function aggiorna(x) {
            document.getElementById("stepShower").value = x;
        }