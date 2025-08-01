const apiUrl = "http://localhost:8082/api/book";
async function deleteBook(){
	const id = document.getElementById("delete-id").value.trim();
	 if (!id) {
	   alert("Please enter a Book ID");
	   return;
	 }
	const res= await fetch(`${apiUrl}/${id}`,{
		method:"DELETE",
		
	});
	if(res.ok){
		alert("deleted Successfully");
		document.getElementById("delete-id").value = "";
	}else{
		alert(`Failed to delete book (status: ${res.status})`);
	}
}