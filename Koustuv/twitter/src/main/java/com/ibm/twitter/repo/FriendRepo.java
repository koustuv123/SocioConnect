package com.ibm.twitter.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ibm.twitter.entity.Friends;

@Repository
public interface FriendRepo extends JpaRepository<Friends, Integer> {
    List<Friends> findByUser1(int user1);
    List<Friends> findByUser2(int user2);
}
