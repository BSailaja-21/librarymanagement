package com.nec;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
@Service
public class BookServiceImp implements BookService {
	private BookRepository repository; //it is a non static variable declaration
	
	public BookServiceImp(BookRepository repository) {
		this.repository = repository; //parameterrized constructor
		//we cannot call zero parameterized constructor
		//we can provide instance variable is nothing but object
	}
	public Book addBook(Book book) {
		return repository.save(book);
	}
	@Override
	public Book add(Book book) {
		// TODO Auto-generated method stub
		return repository.save(book);
	}
	@Override
	public List<Book> getallBooks() {
		// TODO Auto-generated method stub
		return repository.findAll();
	}
	@Override
	public Optional<Book> getBookById(Long id) {
		
		// TODO Auto-generated method stub
		return repository.findById(id);
	}
	@Override
	public Book updateBook(Long id, Book updatebook) {
		return repository.findById(id).map(book->{
		book.setTitle(updatebook.getTitle());
		book.setAuthor(updatebook.getAuthor());
		book.setCategory(updatebook.getCategory());
		book.setAvailable(updatebook.isAvailable());
		return repository.save(book);
		}).orElseThrow();
	}
		
		
		
		
	
	@Override
	public void deleteBook(Long id) {
		repository.deleteById(id);
		// TODO Auto-generated method stub
		
	}
	
	

}
