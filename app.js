/* Utility function to print output */
function print(text) {
    document.getElementById("output").textContent += text + "\n";
}
function clearOutput() {
    document.getElementById("output").textContent = "";
}

/* =========================
   Exercise 20: Nested Loops
   ========================= */
function exercise20() {
    clearOutput();
    print("Exercise 20: Nested For Loops\n");

    var firstNames = ["BlueRay ", "Upchuck ", "Lojack ", "Gizmo ", "Do-Rag "];
    var lastNames = ["Zzz", "Burp", "Dogbone", "Droop"];
    var fullNames = [];

    for (var i = 0; i < firstNames.length; i++) {
        for (var j = 0; j < lastNames.length; j++) {
            fullNames.push(firstNames[i] + lastNames[j]);
        }
    }

    for (var k = 0; k < fullNames.length; k++) {
        print(fullNames[k]);
    }
}

/* =========================
   Exercise 21: Changing Case
   ========================= */
function exercise21() {
    clearOutput();
    print("Exercise 21: Changing Case\n");

    var cityToCheck = prompt("Enter your city:");
    cityToCheck = cityToCheck.toLowerCase();

    var cleanestCities = ["cheyenne", "santa fe", "tucson", "great falls", "honolulu"];
    var found = false;

    for (var i = 0; i < cleanestCities.length; i++) {
        if (cityToCheck === cleanestCities[i]) {
            found = true;
            alert("It's one of the cleanest cities!");
            break;
        }
    }

    if (!found) {
        alert("City not found in cleanest list.");
    }
}

/* =====================================
   Exercise 22: Length & Extracting Parts
   ===================================== */
function exercise22() {
    clearOutput();
    print("Exercise 22: String Length & Slice\n");

    var city = prompt("Enter a city name:");
    var firstChar = city.slice(0, 1).toUpperCase();
    var otherChars = city.slice(1).toLowerCase();
    var cappedCity = firstChar + otherChars;

    print("Original: " + city);
    print("Capitalized: " + cappedCity);

    var text = prompt("Enter some text (no double spaces):");
    for (var i = 0; i < text.length; i++) {
        if (text.slice(i, i + 2) === "  ") {
            alert("No double spaces!");
            return;
        }
    }
    alert("No double spaces found.");
}

/* =========================
   Exercise 23: Finding Segments
   ========================= */
function exercise23() {
    clearOutput();
    print("Exercise 23: Finding Segments\n");

    var text = "World War II was a major global conflict. World War II changed history.";
    print("Original Text:\n" + text + "\n");

    var index = text.indexOf("World War II");

    if (index !== -1) {
        text = text.replace(/World War II/g, "the Second World War");
    }

    print("Updated Text:\n" + text);
}

/* =========================
   Exercise 24: charAt()
   ========================= */
function exercise24() {
    clearOutput();
    print("Exercise 24: charAt()\n");

    var firstName = prompt("Enter your first name:");
    var firstChar = firstName.charAt(0);
    var lastChar = firstName.charAt(firstName.length - 1);

    print("First character: " + firstChar);
    print("Last character: " + lastChar);

    for (var i = 0; i < firstName.length; i++) {
        if (firstName.charAt(i) === "!") {
            alert("Exclamation point found!");
            break;
        }
    }
}

/* =========================
   Exercise 25: Replace Characters
   ========================= */
function exercise25() {
    clearOutput();
    print("Exercise 25: Replace Characters\n");

    var text = "World War II was devastating. World War II affected millions.";
    print("Original Text:\n" + text + "\n");

    var newText = text.replace(/World War II/g, "the Second World War");

    print("Replaced Text:\n" + newText);
}