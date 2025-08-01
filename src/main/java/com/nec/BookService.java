package com.nec;

import java.util.List;
import java.util.Optional;

public interface BookService {
	Book add(Book book);
	List<Book> getallBooks();
	Book updateBook(Long id,Book book);
	void deleteBook(Long id);
	Optional<Book> getBookById(Long id);
	

}
