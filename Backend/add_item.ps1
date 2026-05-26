$uri = "http://localhost:5000/api/product/create"
$filePath = "images\black_bag.jpg"

$form = @{
    title       = "Black Bag"
    description = "A stylish and premium black bag for all occasions."
    price       = 45
    stock       = 10
    category    = "Accessories"
}

# Use curl if Invoke-RestMethod is complex with multipart in older PS versions
# But wait, I'll provide a curl command instead, it's more universal for the user to see what's happening.

# Actually, let's just make a simple script one-liner using curl
curl -X POST $uri `
  -F "title=Black Bag" `
  -F "description=Premium leather black bag" `
  -F "price=45" `
  -F "stock=10" `
  -F "category=Accessories" `
  -F "file=@$filePath"
