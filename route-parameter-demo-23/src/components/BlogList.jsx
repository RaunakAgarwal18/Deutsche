const BlogList = ({ shares }) => {
  return (
    <div className="blog-list">
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead style={{ backgroundColor: '#f4f4f4' }}>
          <tr>
            <th>Share ID</th>
            <th>Share Name</th>
            <th>Issue Date</th>
            <th>Market Price</th>
          </tr>
        </thead>
        <tbody>
          {shares.map((share) => (
            <tr key={share.shareId}>
              <td>{share.shareId}</td>
              <td>{share.shareName}</td>
              <td>{share.issueDate}</td>
              <td>{share.market_price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BlogList;
