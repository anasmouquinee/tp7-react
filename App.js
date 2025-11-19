import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  TouchableOpacity, 
  FlatList, 
  SafeAreaView, 
  Alert 
} from 'react-native';

const PRODUCTS_DATA = [
  {
    id: '1',
    title: 'Baskets Vintage',
    price: '89,99 €',
    description: 'Des baskets au style rétro, confortables et durables pour le quotidien.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    title: 'jeux de batman',
    price: '12,50 €',
    description: 'Figurine d\'action de Batman avec cape et gadgets pour des aventures nocturnes.',
    image: 'https://www.hothbricks.com/wp-content/uploads/2025/08/lego-batman-legacy-dark-knight-gamescom-2025_2.jpg',
  },
  {
    id: '3',
    title: 'jeux de superman',
    price: '15,00 €',
    description: 'Figurine d\'action de Superman avec accessoires pour des aventures épiques.',
    image: 'https://www.toysrus.ca/dw/image/v2/BDFX_PRD/on/demandware.static/-/Sites-toys-master-catalog/default/dw423a93b7/images/F45EFAB8_6.jpg?sw=767&sh=767&sm=fit',
  },
  {
    id: '4',
    title: 'jeux de voiture',
    price: '25,75 €',
    description: 'Un ensemble de voitures miniatures pour les collectionneurs et les enfants.',
    image: 'https://www.gula.ma/cdn/shop/files/cadeau-voiture-teleguidee-enfant-toupis-maroc_1024x1024.jpg?v=1750025284',
  },
];

const ProductCard = ({ product }) => {
  return (
    <View style={styles.cardContainer}>
      <Image 
        source={{ uri: product.image }} 
        style={styles.cardImage} 
      />

      <View style={styles.contentContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>{product.price}</Text>
        </View>

        <Text style={styles.description} numberOfLines={3}>
          {product.description}
        </Text>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => Alert.alert('Produit ajouté', `${product.title} a été ajouté au panier!`)}
        >
          <Text style={styles.buttonText}>Acheter maintenant</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function App() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.sectionHeader}>Produits Phares</Text>
      
      <FlatList
        data={PRODUCTS_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingTop: 20,
  },
  sectionHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 15,
    color: '#333',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  
  cardContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  cardImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  contentContainer: {
    padding: 15,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    flex: 1,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#2e7d32',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});