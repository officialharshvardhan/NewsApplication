import React, { Component } from "react";
import NewsCard from "./NewsCard.js";
import "./Home.css";
export class NewsPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: true,
      page: 1,
      Total:0,
      pageSize: 9,

      error: null,
    };
  }
  async callAPI(p) {
    let category = this.props.category;
    if (category) {
      const api = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=ad1e7e1655ae
426aa66cf695e05d7758&page=${p}&pageSize=${this.state.pageSize}`;
      fetch(api)
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then((data) => {
          this.setState({ articles: data.articles,Total:data.totalResults, loading: false });
        })
        .catch((error) => {
          this.setState({ error: error.message, loading: false });
        });
      return;
    } else {
      const api = `https://newsapi.org/v2/top-headlines?country=us&apiKey=ad1e7e1655ae426aa66cf695e05d7758&page=${p}&pageSize=${this.state.pageSize}`;
      fetch(api)
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then((data) => {
          this.setState({ articles: data.articles, loading: false });
        })
        .catch((error) => {
          this.setState({ error: error.message, loading: false });
        });
    }
  }
  componentDidMount() {
    this.callAPI(this.state.page);
  }
  handelPrev = async () => {
    this.callAPI(this.state.page - 1);
    this.setState({
      page: this.state.page - 1,
    });
  };
  handelNext = async () => {
    this.callAPI(this.state.page + 1);
    this.setState({
      page: this.state.page + 1,
    });
  };
  render() {
    const { articles, loading, error } = this.state;
    if (loading) {
      return (
        <div className="news-page">
          <h2>Loading...</h2>
        </div>
      );
    }
    if (error) {
      return (
        <div className="news-page">
          <h2>Error: {error}</h2>
        </div>
      );
    }
    return (
        <>
      <div className="cards-container">
        {articles.map((article, index) => (
          <NewsCard
            key={index}
            title={article.title}
            description={article.description}
            imageUrl={article.urlToImage}
            url={article.url}
          />
        ))}
        </div>
        <div className="pagination">
          <button
            disabled={this.state.page <= 1}
            onClick={this.handelPrev}
            className="load-more">
            Previous
          </button>
          <button disabled={Math.ceil(this.state.Total/this.state.pageSize)<=this.state.page} className="load-more" onClick={this.handelNext}>
            Next
          </button>
      </div>
      </>
    );
  }
}
export default NewsPage;
