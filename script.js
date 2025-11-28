function checkComment() {
    let comment = document.getElementById("commentBox").value;

    if (comment.trim() === "") {
        alert("Comment cannot be empty!");
        return false;
    }
    alert("Comment posted successfully!");
    return true;
}
