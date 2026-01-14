package com.ibm.twitter.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ibm.twitter.entity.Friends;
import com.ibm.twitter.repo.FriendRepo;

@Service
public class FriendsServiceImpl {

    @Autowired
    FriendRepo friendRepo;

    public List<Friends> findByUser1(int user1) {
        return friendRepo.findByUser1(user1);
    }

    public List<Friends> findByUser2(int user2) {
        return friendRepo.findByUser2(user2);
    }

    public Friends findById(int id) {
        return friendRepo.findById(id).orElse(null);
    }

    public void save(Friends friend) {
        friendRepo.save(friend);
    }

    public void put(Friends friend) {
        friendRepo.save(friend);
    }

    public void deleteById(int id) {
        friendRepo.deleteById(id);
    }
}
