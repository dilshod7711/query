import { useQuery } from "@tanstack/react-query";
import { API } from "../../API/Api";
import {
  Card,
  Grid,
  Image,
  Text,
  Loader,
  Flex,
  Group,
  Badge,
  Button,
} from "@mantine/core";
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct } from "../../store/productSlice";
const Products = () => {
  const { isAuth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const { data: posts, isFetching } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await API.get("/posts");
      return res.data.data;
    },
  });

  const handleDelete = async (id) => {
    try {
      await API.delete(`/posts/${id}`);
      dispatch(deleteProduct(id));
    } catch (error) {
      console.error("Delete product error:", error);
    }
  };

  if (isFetching) {
    return (
      <Flex justify="center" align="center" h="80vh">
        <Loader size="lg" />
      </Flex>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <Grid gutter="lg">
        {posts?.map((post) => (
          <Grid.Col key={post.id} span={{ base: 12, sm: 6, md: 4 }}>
            <Card shadow="md" padding="lg" radius="md" withBorder>
              <Card.Section>
                <Image
                  src={post.imgUrl}
                  fit="cover"
                  alt={post.title}
                  height={200}
                />
              </Card.Section>

              <Text fw={600} size="lg" mt="md">
                {post.title}
              </Text>

              <Text c="dimmed" size="sm" mt="xs" lineClamp={2}>
                {post.content}
              </Text>

              <Group justify="space-between" mt="md">
                <Text size="sm" fw={500}>
                  👤 {post.author}
                </Text>

                <Badge color="blue" variant="light">
                  👁 {post.viewCount}
                </Badge>

                {isAuth && (
                  <Button color="red" onClick={() => handleDelete(post.id)}>
                    Delete
                  </Button>
                )}
                {!isAuth && ""}
              </Group>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </div>
  );
};

export default Products;
