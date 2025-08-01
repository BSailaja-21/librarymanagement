const apiUrl = "http://localhost:8082/api/book";
async function updateBook(){
	const id=document.getElementById("id").value;
	const title=document.getElementById("title").value;
	const author=document.getElementById("author").value;
	const category=document.getElementById("category").value;
	const available =document.getElementById("available").value === "true";
	
	
	const book = {title,author,category,available};
	
	const res = await fetch(`${apiUrl}/${id}`,{
		method:"PUT",
		headers:{"Content-Type":"application/json"},
		body:JSON.stringify(book),
	});
	
	if(res.ok){
		alert("Book Updated Successfully");
		
	}	else {
		alert(`Failed to update book: ${res.status}`);
	    
	  }
	
}
