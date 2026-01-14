package com.ibm.twitter.service;

import com.ibm.twitter.entity.Friends;
import com.ibm.twitter.entity.Tweet;

public interface FriendsService {
	
	Friends findById(int id);
	void save(Tweet tweet);
	void put(Tweet tweet);
	void deleteById(int id);

}
