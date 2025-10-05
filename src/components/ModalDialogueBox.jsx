import {View, Text, TouchableOpacity, StyleSheet, Modal} from 'react-native';
import React, {useState} from 'react';

const ModalDialogueBox = () => {
  const [showvisiabity, setvisiablity] = useState(false);
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.openbutton}
        onPress={() => setvisiablity(true)}>
        <Text>Show Box</Text>
      </TouchableOpacity>
      <Modal
        transparent={true}
        animationType="fade"
        onRequestClose={() => setvisiablity(false)}
        visible={showvisiabity}>
        <View style={styles.Modallayout}>
          <View style={styles.Modalview}>
            <Text style={styles.Modaltitle}>Beautifull Modal</Text>
            <Text style={styles.Modaltext}>This is Beautifull Modal</Text>
            <TouchableOpacity
              style={styles.closebutton}
              onPress={() => setvisiablity(false)}>
              <Text>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ModalDialogueBox;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  openbutton: {
    backgroundColor: 'pink',
    elevation: 2,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 4,
  },
  Modallayout: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    flex: 1,
  },
  Modalview: {
    padding: 20,
    backgroundColor: 'white',
    width: '80%',
    elevation: 5,
    borderRadius: 5,
    alignItems: 'center',
  },
  Modaltitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'grey',
    marginBottom: 10,
  },
  Modaltext: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 20,
  },
  closebutton: {
    backgroundColor: 'pink',
    elevation: 5,
    paddingHorizontal: 12,
    paddingVertical: 24,
    borderRadius: 4,
  },
});
