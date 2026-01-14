package com.ibm.twitter.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ibm.twitter.entity.Friends;
import com.ibm.twitter.service.impl.FriendsServiceImpl;

@RestController
@CrossOrigin("*")
public class FriendController {

    @Autowired
    FriendsServiceImpl friendsService;

    @PostMapping("/friends")
    public ResponseEntity<?> friendConnect(@RequestParam("user1") int user1, @RequestParam("user2") int user2) {
        Friends friend = new Friends(user1, user2);
        friendsService.save(friend);
        return ResponseEntity.ok("done");
    }

    @GetMapping("/friends/{userId}")
    public ResponseEntity<List<Friends>> getFriendsByUserId(@PathVariable int userId) {
        List<Friends> friends = friendsService.findByUser1(userId);
        return ResponseEntity.ok(friends);
    }
}
