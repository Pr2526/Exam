function printRightAlignedTriangle(rows) {
    let triangle = "";
    
    for (let i = 1; i <= rows; i++) {
        
        let spaces = " ".repeat(rows - i);
        
        let numbers = "";
        for (let j = 1; j <= i; j++) {
            numbers += j;
        }
        
        triangle += spaces + numbers + "\n";
    }

    
    document.getElementById("triangle").textContent = triangle;
}

printRightAlignedTriangle(5);