import React, { Component } from 'react'
class NewsCard extends Component {
  render() {
    return (
        <div className="news-card">
            <img src={this.props.imageUrl} alt="News" className="news-image" />
            <div className="news-content">
                <h3 className="news-title">{this.props.title}</h3>
                <p className="news-description">{this.props.description}</p>
                <a href={this.props.url} target="_blank" rel="noopener noreferrer" className="read-more">Read more</a>
            </div>
        </div>
    )
  }

}

export default NewsCard