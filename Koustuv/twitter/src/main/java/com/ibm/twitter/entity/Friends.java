package com.ibm.twitter.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="Friend")
public class Friends {
	
	@Id
	@GeneratedValue (strategy=GenerationType.IDENTITY)
	int id;
	@Column(name="user1")
	int user1;
	@Column(name="user2")
	int user2;
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public int getUser1() {
		return user1;
	}
	public void setUser1(int user1) {
		this.user1 = user1;
	}
	public int getUser2() {
		return user2;
	}
	public void setUser2(int user2) {
		this.user2 = user2;
	}
	public Friends(int id, int user1, int user2) {
		super();
		this.id = id;
		this.user1 = user1;
		this.user2 = user2;
	}
	
	public Friends(int user1, int user2) {
		super();
		this.user1 = user1;
		this.user2 = user2;
	}
	public Friends() {
		super();
		// TODO Auto-generated constructor stub
	}
	@Override
	public String toString() {
		return "Friends [id=" + id + ", user1=" + user1 + ", user2=" + user2 + "]";
	}
	

}
