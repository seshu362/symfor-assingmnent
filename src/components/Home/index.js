import React from 'react';
import './index.css';
import { IoTimeOutline } from "react-icons/io5";
import { BiDish } from "react-icons/bi";
import { FaPlay } from "react-icons/fa";
import {  IoHeartOutline, IoHeart } from "react-icons/io5";
import {  IoChatbubbleOutline, IoShareOutline, IoBookmarkOutline } from "react-icons/io5";
import { HiOutlineDotsHorizontal } from "react-icons/hi";


const Home = () => {
  return (
    <>
        <div className="home-container">
        <div className="home-content">
            <div className="home-left">
            <div className="hot-recipes-tag">
                <span className="recipe-icon">🍳</span>
                <span>Hot Recipes</span>
            </div>
            
            <h1 className="home-title">
                Spicy delicious chicken wings
            </h1>
            
            <p className="home-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
            </p>
            
            <div className="home-info">
                <div className="info-item">
                <IoTimeOutline className="info-icon" />
                <span>30 Minutes</span>
                </div>
                <div className="info-item">
                <BiDish className="info-icon" />
                <span>Chicken</span>
                </div>
            </div>
            
            <div className="author-section">
                <div className="author-info">
                <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face" 
                    alt="John Smith" 
                    className="author-image"
                />
                <div className="author-details">
                    <h4>John Smith</h4>
                    <p>15 March 2022</p>
                </div>
                </div>
                
                <button className="view-recipe-btn">
                <FaPlay className="play-icon" />
                View Recipes
                </button>
            </div>
            </div>
            
            <div className="home-right">
            <div className="recipe-badge">
                <span className="badge-text">HANDPICKED RECIPES</span>
            </div>
            <div className="food-image-container">
                <img 
                src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=600&fit=crop" 
                alt="Spicy chicken wings" 
                className="food-image"
                />
            </div>
            </div>
        </div>
        </div>

        <div className="categories-container">
            <div className="categories-header">
                <h2 className="categories-title">Categories</h2>
                <button className="view-all-btn">View All Categories</button>
            </div>
            
            <div className="categories-list">

                <div className="category-card">
                <div className="category-image-wrapper" style={{ backgroundColor: '#f5f5f5' }}>
                    <img 
                    src="https://images.unsplash.com/photo-1551326844-4df70f78d0e9?w=200&h=200&fit=crop" 
                    alt="Breakfast" 
                    className="category-image"
                    />
                </div>
                <h3 className="category-name">Breakfast</h3>
                </div>

                <div className="category-card">
                <div className="category-image-wrapper" style={{ backgroundColor: '#e8f5e8' }}>
                    <img 
                    src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop" 
                    alt="Vegan" 
                    className="category-image"
                    />
                </div>
                <h3 className="category-name">Vegan</h3>
                </div>

                <div className="category-card">
                <div className="category-image-wrapper" style={{ backgroundColor: '#ffe8e8' }}>
                    <img 
                    src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=200&h=200&fit=crop" 
                    alt="Meat" 
                    className="category-image"
                    />
                </div>
                <h3 className="category-name">Meat</h3>
                </div>

                <div className="category-card">
                <div className="category-image-wrapper" style={{ backgroundColor: '#fff8e1' }}>
                    <img 
                    src="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=200&h=200&fit=crop" 
                    alt="Dessert" 
                    className="category-image"
                    />
                </div>
                <h3 className="category-name">Dessert</h3>
                </div>

                <div className="category-card">
                <div className="category-image-wrapper" style={{ backgroundColor: '#fff3cd' }}>
                    <img 
                    src="https://images.unsplash.com/photo-1551326844-4df70f78d0e9?w=200&h=200&fit=crop" 
                    alt="Lunch" 
                    className="category-image"
                    />
                </div>
                <h3 className="category-name">Lunch</h3>
                </div>

                <div className="category-card">
                <div className="category-image-wrapper" style={{ backgroundColor: '#f4e4c1' }}>
                    <img 
                    src="https://images.unsplash.com/photo-1511381939415-e44015466834?w=200&h=200&fit=crop" 
                    alt="Chocolate" 
                    className="category-image"
                    />
                </div>
                <h3 className="category-name">Chocolate</h3>
                </div>

            </div>
        </div>

        <div className="recipes-container">
            <div className="recipes-header">
                <h2 className="recipes-title">Simple and tasty recipes</h2>
                <p className="recipes-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
                tempor incididunt ut labore et dolore magna aliqua enim ad minim
                </p>
            </div>
            
            <div className="recipes-grid">
                <div className="recipes-row">
                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" 
                            alt="Big and Juicy Wagyu Beef Cheeseburger" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeart className="heart-icon liked" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Big and Juicy Wagyu Beef Cheeseburger</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Snack</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop" 
                            alt="Fresh Lime Roasted Salmon with Ginger Sauce" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Fresh Lime Roasted Salmon with Ginger Sauce</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Fish</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop" 
                            alt="Strawberry Oatmeal Pancake with Honey Syrup" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Strawberry Oatmeal Pancake with Honey Syrup</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Breakfast</span>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
                
                <div className="recipes-row">
                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop" 
                            alt="Fresh and Healthy Mixed Mayonnaise Salad" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeart className="heart-icon liked" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Fresh and Healthy Mixed Mayonnaise Salad</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Healthy</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=300&fit=crop" 
                            alt="Chicken Meatballs with Cream Cheese" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Chicken Meatballs with Cream Cheese</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Meat</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=300&fit=crop" 
                            alt="Chicken Meatballs with Cream Cheese" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Chicken Meatballs with Cream Cheese</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Meat</span>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
                <div className="recipes-row">
                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" 
                            alt="Big and Juicy Wagyu Beef Cheeseburger" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeart className="heart-icon liked" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Fruity Pancake with Orange & Blueberry</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Snack</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop" 
                            alt="Fresh Lime Roasted Salmon with Ginger Sauce" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">The Best Easy One Pot Chicken and Rice</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Fish</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop" 
                            alt="Strawberry Oatmeal Pancake with Honey Syrup" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">The Creamiest Creamy Chicken and Bacon Pasta</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Breakfast</span>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="chef-section">
            <div className="chef-container">
                <div className="chef-content">
                <div className="chef-text">
                    <h2 className="chef-title">
                    Everyone can be a chef in their own kitchen
                    </h2>
                    <p className="chef-description">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do 
                    eiusmod tempor incididunt ut labore et dolore magna aliqua enim 
                    ad minim
                    </p>
                    <button className="learn-more-btn">Learn More</button>
                </div>
                
                <div className="chef-image-section">
                    <div className="chef-image-container">
                    <img 
                        src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&h=600&fit=crop" 
                        alt="Professional Chef" 
                        className="chef-image"
                    />
                    </div>
                </div>
                </div>
            </div>
        </div>

        <div className="instagram-section">
            <div className="instagram-container">
                <div className="instagram-header">
                <h2 className="instagram-title">Check out @foodieland on Instagram</h2>
                <p className="instagram-description">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
                    tempor incididunt ut labore et dolore magna aliqua enim ad minim
                </p>
                </div>
                
                <div className="instagram-posts">

                {/* Post 1 */}
                <div className="instagram-post">
                    <div className="post-header">
                    <div className="profile-info">
                        <div className="profile-avatar">
                        <img 
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face" 
                            alt="Foodieland" 
                            className="avatar-image"
                        />
                        </div>
                        <div className="profile-details">
                        <div className="profile-name">
                            <span className="username">Foodieland</span>
                            <span className="verified">✓</span>
                        </div>
                        <span className="location">Tokyo, Japan</span>
                        </div>
                    </div>
                    <HiOutlineDotsHorizontal className="more-options" />
                    </div>
                    
                    <div className="post-image-container">
                    <img 
                        src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop" 
                        alt="Food post" 
                        className="post-image"
                    />
                    <div className="post-counter">1/3</div>
                    </div>
                    
                    <div className="post-actions">
                    <div className="action-buttons">
                        <IoHeartOutline className="action-icon" />
                        <IoChatbubbleOutline className="action-icon" />
                        <IoShareOutline className="action-icon" />
                    </div>
                    <IoBookmarkOutline className="bookmark-icon" />
                    </div>
                    
                    <div className="post-content">
                    <div className="likes-section">
                        <div className="liked-by">
                        <img 
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=20&h=20&fit=crop&crop=face" 
                            alt="craig_love" 
                            className="liked-avatar"
                        />
                        <span>Liked by <strong>craig_love</strong> and <strong>44,686</strong></span>
                        </div>
                    </div>
                    
                    <div className="caption">
                        <span className="username-caption">Foodieland</span>
                        <span className="caption-text">The vegetables dishes need to have certain vitamin for those people</span>
                    </div>
                    
                    <div className="post-date">September 19</div>
                    </div>
                </div>

                {/* Post 2 */}
                <div className="instagram-post">
                    <div className="post-header">
                    <div className="profile-info">
                        <div className="profile-avatar">
                        <img 
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face" 
                            alt="Foodieland" 
                            className="avatar-image"
                        />
                        </div>
                        <div className="profile-details">
                        <div className="profile-name">
                            <span className="username">Foodieland</span>
                            <span className="verified">✓</span>
                        </div>
                        <span className="location">Tokyo, Japan</span>
                        </div>
                    </div>
                    <HiOutlineDotsHorizontal className="more-options" />
                    </div>
                    
                    <div className="post-image-container">
                    <img 
                        src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop" 
                        alt="Food post" 
                        className="post-image"
                    />
                    <div className="post-counter">1/3</div>
                    </div>
                    
                    <div className="post-actions">
                    <div className="action-buttons">
                        <IoHeartOutline className="action-icon" />
                        <IoChatbubbleOutline className="action-icon" />
                        <IoShareOutline className="action-icon" />
                    </div>
                    <IoBookmarkOutline className="bookmark-icon" />
                    </div>
                    
                    <div className="post-content">
                    <div className="likes-section">
                        <div className="liked-by">
                        <img 
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=20&h=20&fit=crop&crop=face" 
                            alt="craig_love" 
                            className="liked-avatar"
                        />
                        <span>Liked by <strong>craig_love</strong> and <strong>44,686</strong></span>
                        </div>
                    </div>
                    
                    <div className="caption">
                        <span className="username-caption">Foodieland</span>
                        <span className="caption-text">The vegetables dishes need to have certain vitamin for those people</span>
                    </div>
                    
                    <div className="post-date">September 19</div>
                    </div>
                </div>

                

                {/* Post 3 */}
                <div className="instagram-post">
                    <div className="post-header">
                    <div className="profile-info">
                        <div className="profile-avatar">
                        <img 
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face" 
                            alt="Foodieland" 
                            className="avatar-image"
                        />
                        </div>
                        <div className="profile-details">
                        <div className="profile-name">
                            <span className="username">Foodieland</span>
                            <span className="verified">✓</span>
                        </div>
                        <span className="location">Tokyo, Japan</span>
                        </div>
                    </div>
                    <HiOutlineDotsHorizontal className="more-options" />
                    </div>
                    
                    <div className="post-image-container">
                    <img 
                        src="https://images.unsplash.com/photo-1506802913710-40e2e66339c9?w=400&h=400&fit=crop" 
                        alt="Food post" 
                        className="post-image"
                    />
                    <div className="post-counter">1/3</div>
                    </div>
                    
                    <div className="post-actions">
                    <div className="action-buttons">
                        <IoHeartOutline className="action-icon" />
                        <IoChatbubbleOutline className="action-icon" />
                        <IoShareOutline className="action-icon" />
                    </div>
                    <IoBookmarkOutline className="bookmark-icon" />
                    </div>
                    
                    <div className="post-content">
                    <div className="likes-section">
                        <div className="liked-by">
                        <img 
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=20&h=20&fit=crop&crop=face" 
                            alt="craig_love" 
                            className="liked-avatar"
                        />
                        <span>Liked by <strong>craig_love</strong> and <strong>44,686</strong></span>
                        </div>
                    </div>
                    
                    <div className="caption">
                        <span className="username-caption">Foodieland</span>
                        <span className="caption-text">What are you doing before start cooking? prepare the tools or ingredients?</span>
                    </div>
                    
                    <div className="post-date">September 19</div>
                    </div>
                </div>

                {/* Post 4 */}
                <div className="instagram-post">
                    <div className="post-header">
                    <div className="profile-info">
                        <div className="profile-avatar">
                        <img 
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face" 
                            alt="Foodieland" 
                            className="avatar-image"
                        />
                        </div>
                        <div className="profile-details">
                        <div className="profile-name">
                            <span className="username">Foodieland</span>
                            <span className="verified">✓</span>
                        </div>
                        <span className="location">Tokyo, Japan</span>
                        </div>
                    </div>
                    <HiOutlineDotsHorizontal className="more-options" />
                    </div>
                    
                    <div className="post-image-container">
                    <img 
                        src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=400&fit=crop" 
                        alt="Food post" 
                        className="post-image"
                    />
                    <div className="post-counter">1/3</div>
                    </div>
                    
                    <div className="post-actions">
                    <div className="action-buttons">
                        <IoHeartOutline className="action-icon" />
                        <IoChatbubbleOutline className="action-icon" />
                        <IoShareOutline className="action-icon" />
                    </div>
                    <IoBookmarkOutline className="bookmark-icon" />
                    </div>
                    
                    <div className="post-content">
                    <div className="likes-section">
                        <div className="liked-by">
                        <img 
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=20&h=20&fit=crop&crop=face" 
                            alt="craig_love" 
                            className="liked-avatar"
                        />
                        <span>Liked by <strong>craig_love</strong> and <strong>44,686</strong></span>
                        </div>
                    </div>
                    
                    <div className="caption">
                        <span className="username-caption">Foodieland</span>
                        <span className="caption-text">Steak never be wrong, it's suitable for you who want romantic dinner</span>
                    </div>
                    
                    <div className="post-date">September 19</div>
                    </div>
                </div>

                </div>
            </div>
        </div>

        <div className="recipes-container">
            <div className="recipes-header-1">
                <>
                <h2 className="recipes-title">Try this delicious recipe to make your day</h2>
                </>
                <>
                <p className="recipes-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
                tempor incididunt ut labore et dolore magna aliqua enim ad minim
                </p>
                </>
                
            </div>
            
            <div className="recipes-grid">
                <div className="recipes-row">
                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" 
                            alt="Big and Juicy Wagyu Beef Cheeseburger" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeart className="heart-icon liked" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Big and Juicy Wagyu Beef Cheeseburger</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Snack</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop" 
                            alt="Fresh Lime Roasted Salmon with Ginger Sauce" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Fresh Lime Roasted Salmon with Ginger Sauce</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Fish</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop" 
                            alt="Strawberry Oatmeal Pancake with Honey Syrup" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Strawberry Oatmeal Pancake with Honey Syrup</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Breakfast</span>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
                <div className="recipes-row">
                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop" 
                            alt="Fresh and Healthy Mixed Mayonnaise Salad" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeart className="heart-icon liked" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Fresh and Healthy Mixed Mayonnaise Salad</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Healthy</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=300&fit=crop" 
                            alt="Chicken Meatballs with Cream Cheese" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Chicken Meatballs with Cream Cheese</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Meat</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=300&fit=crop" 
                            alt="Chicken Meatballs with Cream Cheese" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Chicken Meatballs with Cream Cheese</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Meat</span>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
                <div className="recipes-row">
                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" 
                            alt="Big and Juicy Wagyu Beef Cheeseburger" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeart className="heart-icon liked" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">Fruity Pancake with Orange & Blueberry</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Snack</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop" 
                            alt="Fresh Lime Roasted Salmon with Ginger Sauce" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">The Best Easy One Pot Chicken and Rice</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Fish</span>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="recipe-card">
                        <div className="recipe-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop" 
                            alt="Strawberry Oatmeal Pancake with Honey Syrup" 
                            className="recipe-image"
                        />
                        <div className="recipe-heart">
                            <IoHeartOutline className="heart-icon" />
                        </div>
                        </div>
                        <div className="recipe-content">
                        <h3 className="recipe-title">The Creamiest Creamy Chicken and Bacon Pasta</h3>
                        <div className="recipe-info">
                            <div className="info-item">
                            <IoTimeOutline className="info-icon" />
                            <span>30 Minutes</span>
                            </div>
                            <div className="info-item">
                            <BiDish className="info-icon" />
                            <span>Breakfast</span>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="newsletter-banner">
            <div className="newsletter-content">
                <div className="newsletter-center">
                <h1>Deliciousness to your inbox</h1>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim
                </p>
                <form className="newsletter-form">
                    <input type="email" placeholder="Your email address..." />
                    <button type="submit">Subscribe</button>
                </form>
                </div>
            </div>
        </div>

    </>

  );
};

export default Home;












